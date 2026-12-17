'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const net = require('node:net');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');

async function debuggerPort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const { port } = server.address();
  await new Promise(resolve => server.close(resolve));
  return port;
}

async function eventually(fn, timeout, reason) {
  const until = Date.now() + timeout;
  while (Date.now() < until) {
    const value = await fn();
    if (value) return value;
    await delay(120);
  }
  throw Error(reason);
}

async function connect(port) {
  const endpoint = await eventually(async () => {
    try {
      const res = await fetch('http://127.0.0.1:' + port + '/json/list', { signal: AbortSignal.timeout(900) });
      return (await res.json()).find(page => page.type === 'page' && page.url.startsWith('circuitlab://app/labs/circuit'))?.webSocketDebuggerUrl;
    } catch { return null; }
  }, 35000, 'Circuit Lab did not open its local start page.');
  const socket = new WebSocket(endpoint);
  const errors = [], pending = new Map();
  let serial = 0;
  socket.addEventListener('message', event => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
    const callback = pending.get(msg.id);
    if (!callback) return;
    pending.delete(msg.id);
    clearTimeout(callback.timer);
    if(msg.error)callback.reject(Error(msg.error.message));
    else callback.resolve(msg.result);
  });
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', () => reject(Error('Could not inspect the test app.')), { once: true });
  });
  const send = (method, params = {}, timeout = 180000) => new Promise((resolve, reject) => {
    const id = ++serial;
    const timer = setTimeout(() => { pending.delete(id); reject(Error('Timed out waiting for ' + method)); }, timeout);
    pending.set(id,{resolve,reject,timer});
    socket.send(JSON.stringify({id,method,params}));
  });
  const evaluate = async (fn, args = []) => {
    const result = await send('Runtime.evaluate', {
      expression: '(' + fn.toString() + ')(...' + JSON.stringify(args) + ')', awaitPromise: true, returnByValue: true
    });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  await send('Runtime.enable');
  return { socket, errors, send, evaluate };
}

async function basicChecks(debug) {
  const {evaluate,send}=debug;
  await eventually(() => evaluate(() => !!document.querySelector('#cw-open-sketch') &&
    /26 PARTS/.test(document.querySelector('#cw-object-count').textContent)), 25000, 'The starter circuit did not load.');
  const info=await evaluate(async()=>{
    await document.fonts.ready;
    const assets=await Promise.all([
      '/labs/circuit/firmware/oled-uno.hex','/labs/circuit/firmware/pico-example.uf2',
      '/labs/circuit/firmware/esp32-gpio.bin','/labs/circuit/esp32-core.wasm','/labs/circuit/fonts/offline.css'
    ].map(async url=>({url,ok:(await fetch(url)).ok})));
    document.querySelector('#cw-open-sketch').click();
    return {
      assets, renderedFonts:Array.from(document.fonts).filter(font=>font.status==='loaded').map(font=>font.family),
      running:document.querySelector('#cw-power').getAttribute('aria-pressed'),
      renderer:document.querySelector('#ac-circuit-workbench').dataset.renderer
    };
  });
  assert.ok(info.assets.every(asset=>asset.ok), JSON.stringify(info.assets));
  assert.ok(info.renderedFonts.includes('DM Sans') && info.renderedFonts.includes('Space Grotesk'), JSON.stringify(info.renderedFonts));
  assert.equal(info.running,'true');
  await eventually(() => evaluate(() => !!document.querySelector('#cw-sketch-code')), 15000, 'The Arduino editor did not open.');
  const editor=await evaluate(()=>({
    source:document.querySelector('#cw-sketch-code').value.includes('writeDigit'),
    offline:document.querySelector('.cw-sketch-connector').textContent.includes('Offline compiler'),
    bridge:typeof window.CircuitLabDesktop.arduino==='function',
    external:performance.getEntriesByType('resource').filter(item=>/^https?:/.test(item.name)).map(item=>item.name),
    simulation:document.querySelector('#ac-circuit-workbench').dataset.simulation
  }));
  assert.ok(editor.source&&editor.offline&&editor.bridge, JSON.stringify(editor));
  assert.deepEqual(editor.external,[]);
  assert.equal(editor.simulation,'worker');
  if(process.argv.includes('--capture')){
    const screenshot=await send('Page.captureScreenshot',{format:'png'});
    await fs.writeFile(path.join(__dirname,'.build','desktop-preview.png'),Buffer.from(screenshot.data,'base64'));
  }
  console.log(JSON.stringify({starter:'powered',renderer:info.renderer,simulator:editor.simulation,nativeEditor:true,localFonts:info.renderedFonts,localFirmware:info.assets.length,outboundResources:editor.external.length}));
}

async function compilationChecks(debug) {
  const {evaluate}=debug;
  const records=[
    ['uno',13,'D13','hex'],['nano',13,'D13','hex'],['mega',13,'D13','hex'],
    ['attiny85',0,'PB0','hex'],['pico',22,'GP22','uf2'],['esp32',2,'GPIO2','bin']
  ];
  for(const [board,pin,output,extension] of records){
    const report=await evaluate(async(board,pin,output)=>{
      const source='void setup(){ pinMode('+pin+',OUTPUT); }\nvoid loop(){ digitalWrite('+pin+',HIGH); delay(20); digitalWrite('+pin+',LOW); delay(20); }';
      const compiled=await window.CircuitLabDesktop.arduino('compile',{board,source});
      if(!compiled.ok)throw Error(compiled.error+'\n'+compiled.diagnostics);
      const bytes=Uint8Array.from(atob(compiled.result.firmware),value=>value.charCodeAt(0));
      let runtime;
      if(board==='attiny85'){
        await CircuitProcessors.ensure(board);
        runtime=new CircuitTiny.TinyRuntime(new TextDecoder().decode(bytes));
      }else if(board==='pico'){
        await CircuitProcessors.ensure(board);
        runtime=new CircuitPico.PicoRuntime(bytes);
      }else if(board==='esp32'){
        await CircuitProcessors.ensure(board);
        runtime=new CircuitESP.ESP32Runtime(bytes,{runtimeFeatures:{pins:[2],i2c:false,spi:false}});
      }else runtime=new CircuitAVR.UnoRuntime(new TextDecoder().decode(bytes),undefined,board);
      const bits=new Set();
      try{
        for(let i=1;i<=9;i++){
          runtime.advanceTo(i*.01);
          const bit=runtime.drives[output]?.bit;
          if(bit!==undefined)bits.add(bit);
        }
      }finally{runtime.dispose?.();}
      return {board,bytes:bytes.length,extension:compiled.result.extension,toggled:bits.has(0)&&bits.has(1),error:runtime.unsupported||''};
    },[board,pin,output]);
    assert.ok(report.toggled&&!report.error&&report.extension===extension, JSON.stringify(report));
    console.log(JSON.stringify(report));
  }
  const invalid=await evaluate(async()=>await window.CircuitLabDesktop.arduino('compile',{
    board:'uno',source:'void setup(){ doesNotExist(); } void loop(){}'
  }));
  assert.equal(invalid.ok,false);
  assert.match(invalid.diagnostics,/doesNotExist/);

  await evaluate(() => document.querySelector('#cw-sketch-sim').click());
  const completed=await eventually(() => evaluate(() => {
    const state=document.querySelector('#cw-sketch-status');
    return /Uploaded|error|could not/i.test(state.textContent)?{message:state.textContent,log:document.querySelector('#cw-sketch-log').textContent}:null;
  }),180000,'The simulation upload did not finish.');
  assert.match(completed.message,/Uploaded/,completed.log);
  const saved=await eventually(() => evaluate(()=>{
    const state=JSON.parse(localStorage.getItem('ac.circuit-lab.project.v1')||'null')?.state?.privateContent;
    return !!state?.parts.some(part=>part.type==='uno'&&part.sketch?.includes('writeDigit')&&part.firmwareHex);
  }),9000,'The sketch was not saved with the circuit.');
  assert.equal(saved,true);
  const ports=await evaluate(async()=>window.CircuitLabDesktop.arduino('ports'));
  assert.ok(ports.ok&&Array.isArray(ports.result.ports),JSON.stringify(ports));
  console.log(JSON.stringify({uiUpload:'saved',compilerErrors:'shown',usbDiscovery:'available',simulationUpload:'complete'}));
}

async function main() {
  const executable=path.resolve(process.argv[2]||path.join(__dirname,'.build/electron-dist/electron.exe'));
  const binaryOnly=process.argv.includes('--packaged');
  const port=await debuggerPort();
  const profile=await fs.mkdtemp(path.join(__dirname, '.build','desktop-test-'));
  const args=['--circuit-lab-headless','--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port='+port,'--user-data-dir='+profile];
  if(!binaryOnly)args.push(__dirname);
  const proxy='http://127.0.0.1:1';
  const child=spawn(executable,args,{windowsHide:true,stdio:['ignore','ignore','pipe'],
    env:{...process.env,HTTP_PROXY:proxy,HTTPS_PROXY:proxy,ALL_PROXY:proxy,NO_PROXY:'127.0.0.1,localhost'}});
  let logs='';
  child.stderr.on('data',data=>{logs=(logs+data.toString()).slice(-4500);});
  let debug;
  try{
    debug=await connect(port);
    await basicChecks(debug);
    if(!process.argv.includes('--render-only'))await compilationChecks(debug);
    assert.deepEqual(debug.errors,[]);
  }catch(error){
    if(logs)console.error(logs);
    throw error;
  }finally{
    debug?.socket.close();
    child.kill();
  }
}
main().catch(error=>{console.error(error.stack);process.exitCode=1;});

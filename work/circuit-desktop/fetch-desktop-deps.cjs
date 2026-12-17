'use strict';
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { createHash } = require('node:crypto');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');

const run = promisify(execFile);
const build = path.join(__dirname, '.build');
const indexes = path.join(build, 'arduino/data');
const downloads = path.join(build, 'arduino-downloads/packages');
const release = '45.8.0';
const platforms = [
  ['arduino','avr','1.8.6'],['ATTinyCore','avr','1.5.2'],
  ['rp2040','rp2040','4.3.1'],['esp32','esp32','2.0.17']
];
// Only the original RP2040 and classic ESP32 are selectable in Circuit Lab.
const unusedTools = new Set(['pqt-gcc-riscv','xtensa-esp32s2-elf-gcc','xtensa-esp32s3-elf-gcc',
  'riscv32-esp-elf-gcc','riscv32-esp-elf-gdb','xtensa-esp-elf-gdb','openocd-esp32']);
const stream = fs.createReadStream;

async function sha256(file) {
  const hash = createHash('sha256');
  for await (const chunk of stream(file)) hash.update(chunk);
  return hash.digest('hex');
}

function archive(item) {
  const url = new URL(item.url);
  if (url.protocol === 'http:') url.protocol = 'https:';
  const checksum = item.checksum.toLowerCase().replace(/^sha-?256:/, '');
  if (!/^[\da-f]{64}$/.test(checksum) || path.basename(item.archiveFileName) !== item.archiveFileName) {
    throw Error('Invalid package archive metadata.');
  }
  return { name: item.archiveFileName, size: Number(item.size), sha: checksum, url: url.href };
}

async function boardArchives() {
  const files = (await fsp.readdir(indexes)).filter(file=>/^package.*_index\.json$/.test(file));
  const catalog = await Promise.all(files.map(async file => {
    const filename = path.join(indexes, file);
    return { filename, index: JSON.parse(await fsp.readFile(filename, 'utf8')) };
  }));
  const packages = catalog.flatMap(entry=>entry.index.packages);
  const results = new Map(), touched=new Set();
  for(const [vendor, arch, version] of platforms) {
    const entry=catalog.find(item=>item.index.packages.some(p=>p.name===vendor&&p.platforms?.some(p=>p.architecture===arch&&p.version===version)));
    const platform=entry?.index.packages.find(p=>p.name===vendor).platforms.find(p=>p.architecture===arch&&p.version===version);
    if (!platform) throw Error('Missing board index entry for ' + vendor + ':' + arch);
    if(vendor==='esp32'||vendor==='rp2040'){
      platform.toolsDependencies=platform.toolsDependencies.filter(tool=>!unusedTools.has(tool.name));
      touched.add(entry);
    }
    results.set(platform.archiveFileName, archive(platform));
    for(const dep of platform.toolsDependencies){
      const tool=packages.filter(p=>p.name===dep.packager).flatMap(p=>p.tools||[]).find(t=>t.name===dep.name&&t.version===dep.version);
      const host=tool?.systems.find(v=>v.host==='x86_64-mingw32')||tool?.systems.find(v=>/mingw|windows/i.test(v.host));
      if(!host)throw Error('No Windows archive for '+dep.name);
      results.set(host.archiveFileName,archive(host));
    }
  }
  for(const entry of touched)await fsp.writeFile(entry.filename, JSON.stringify(entry.index));
  return [...results.values()].map(item=>({...item,folder:downloads}));
}

async function electronArchive(){
  const {stdout}=await run('curl.exe',['-fLsS','--retry','2','https://api.github.com/repos/electron/electron/releases/tags/v'+release],{maxBuffer:2*1024*1024,windowsHide:true});
  const name='electron-v'+release+'-win32-x64.zip';
  const a=JSON.parse(stdout).assets.find(asset=>asset.name===name);
  if(!a?.digest)throw Error('Missing the Electron Windows archive checksum.');
  return {...archive({url:a.browser_download_url,archiveFileName:a.name,size:a.size,checksum:a.digest}),folder:path.join(build,'electron-cache')};
}

async function valid(file, entry) {
  try { return (await fsp.stat(file)).size===entry.size && await sha256(file)===entry.sha; }
  catch (error) { if(error.code==='ENOENT')return false; throw error; }
}

async function download(entry, tasks) {
  const final=path.join(entry.folder,entry.name);
  await fsp.mkdir(entry.folder,{recursive:true});
  if(await valid(final,entry)){
    console.log('Verified '+entry.name);
    return;
  }
  const folder=path.join(entry.folder,'.partials');
  await fsp.mkdir(folder,{recursive:true});
  const size=entry.size, partSize=12*1024*1024;
  const parts=[];
  for(let offset=0;offset<size;offset+=partSize){
    const end=Math.min(offset+partSize,size)-1,length=end-offset+1;
    const file=path.join(folder,entry.name+'.'+offset);
    parts.push(file);
    tasks.push(async ()=>{
      const info=await fsp.stat(file).catch(error=>{if(error.code!=='ENOENT')throw error;});
      if(info?.size===length)return;
      const tmp=file+'.incoming';
      const flags=['-fLsS','--retry','3','--retry-all-errors','--connect-timeout','30','--max-time','480'];
      if(length!==size)flags.push('--range',offset+'-'+end,'--max-filesize',String(length));
      await run('curl.exe',[...flags,entry.url,'-o',tmp],{windowsHide:true});
      if((await fsp.stat(tmp)).size!==length)throw Error('Incomplete download segment for '+entry.name);
      await fsp.rename(tmp,file);
    });
  }
  return async ()=>{
    const tmp=final+'.verified';
    const bytes=async function*(){for(const file of parts)yield* stream(file);};
    await pipeline(Readable.from(bytes()),fs.createWriteStream(tmp));
    if(!await valid(tmp,entry))throw Error('Checksum mismatch for '+entry.name);
    await fsp.rename(tmp,final);
    for(const file of parts)await fsp.unlink(file);
    console.log('Verified '+entry.name);
    return final;
  };
}

async function main(){
  const args=process.argv.slice(2);
  const entries=[];
  if(!args.includes('--electron-only'))entries.push(...await boardArchives());
  if(!args.includes('--boards-only'))entries.push(await electronArchive());
  const tasks=[],completions=[];
  for(const item of entries){
    const finish=await download(item,tasks);
    if(finish)completions.push(finish);
  }
  const batches=Array.from({length:Math.min(14,tasks.length)},async()=>{
    let current;
    while((current=tasks.shift()))await current();
  });
  await Promise.all(batches);
  await Promise.all(completions.map(finish=>finish()));
  if(!args.includes('--boards-only')){
    const directory=path.join(build,'electron-dist');
    await fsp.mkdir(directory,{recursive:true});
    await run('tar.exe',['-xf',path.join(build,'electron-cache','electron-v'+release+'-win32-x64.zip'),'-C',directory],{windowsHide:true,maxBuffer:1024*1024});
  }
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});

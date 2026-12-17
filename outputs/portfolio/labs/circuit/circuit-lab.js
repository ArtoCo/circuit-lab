(()=>{
'use strict';
// Catalog transcribed from the public BBRouter v0.60.10 library, 7 Dec 2026.
const CHIP_FUNCTIONS={
  '00':['Quad 2-input NAND',14],'01':['Quad 2-input NAND, open collector',14],'02':['Quad 2-input NOR',14],'03':['Quad 2-input NAND, open collector',14],'04':['Hex inverter',14],'05':['Hex inverter, open collector',14],'08':['Quad 2-input AND',14],'10':['Triple 3-input NAND',14],'11':['Triple 3-input AND',14],'14':['Hex Schmitt-trigger inverter',14],'20':['Dual 4-input NAND',14],'21':['Dual 4-input AND',14],'27':['Triple 3-input NOR',14],'30':['8-input NAND',14],'32':['Quad 2-input OR',14],'47':['BCD to 7-segment decoder/driver',16],'73':['Dual JK flip-flop with clear',14],'74':['Dual D flip-flop',14],'75':['4-bit latch',16],'76':['Dual JK flip-flop',16],'83':['4-bit full adder',16],'85':['4-bit magnitude comparator',16],'86':['Quad 2-input XOR',14],'90':['Decade counter',14],'107':['Dual JK flip-flop',14],'112':['Dual JK flip-flop with preset and clear',16],'123':['Dual retriggerable monostable',16],'125':['Quad bus buffer, three-state',14],'126':['Quad bus buffer, three-state, enables active high',14],'132':['Quad 2-input NAND Schmitt trigger',14],'138':['3-to-8 decoder',16],'139':['Dual 2-to-4 decoder',16],'148':['8-to-3 priority encoder',16],'151':['8-to-1 multiplexer',16],'153':['Dual 4-to-1 multiplexer',16],'155':['Dual 2-to-4 decoder/demultiplexer',16],'157':['Quad 2-to-1 multiplexer',16],'161':['4-bit binary counter',16],'163':['4-bit binary counter, synchronous clear',16],'164':['8-bit shift register, serial in, parallel out',14],'165':['8-bit shift register, parallel in, serial out',16],'173':['4-bit D register',16],'174':['Hex D flip-flop with clear',16],'175':['Quad D flip-flop with clear',16],'181':['4-bit arithmetic logic unit',24],'189':['64-bit RAM (16×4)',16],'193':['Presettable 4-bit binary up/down counter',16],'238':['3-to-8 decoder, outputs active high',16],'240':['Octal inverting buffer, three-state',20],'244':['Octal buffer, three-state',20],'245':['Octal bus transceiver',20],'257':['Quad 2-to-1 multiplexer, three-state',16],'273':['Octal D flip-flop',20],'283':['4-bit full adder',16],'299':['8-bit universal shift register, three-state',20],'373':['Octal transparent latch, three-state',20],'374':['Octal D flip-flop, three-state',20],'377':['Octal D flip-flop with enable',20],'541':['Octal buffer, three-state, flow-through',20],'573':['Octal transparent latch, three-state, flow-through',20],'574':['Octal D flip-flop, three-state, flow-through',20],'595':['8-bit shift register with output latch',16],'4017':['Decade counter with 10 decoded outputs',16],'4020':['14-stage binary ripple counter',16],'4040':['12-stage binary ripple counter',16],'4060':['14-stage ripple counter with oscillator',16],'4511':['BCD to 7-segment latch/decoder/driver',16],'4514':['4-to-16 decoder with input latch',24]
};
const LS_SUFFIXES='00 01 02 03 04 05 08 10 11 14 20 30 32 47 73 74 75 76 83 85 86 90 107 123 125 138 139 148 151 155 157 161 173 174 175 181 189 240 244 245 257 273 283 373 374'.split(' ');
const HC_SUFFIXES='00 02 04 05 08 10 11 14 20 21 27 30 32 73 74 75 85 86 107 112 123 125 126 132 138 139 151 153 157 161 163 164 165 173 174 175 193 238 240 244 245 257 273 283 299 373 374 377 541 573 574 595 4017 4020 4040 4060 4511 4514'.split(' ');
const CD_FUNCTIONS=[['4001','Quad 2-input NOR',14],['4002','Dual 4-input NOR',14],['4011','Quad 2-input NAND',14],['4012','Dual 4-input NAND',14],['4013','Dual D flip-flop with set and reset',14],['4015','Dual 4-stage shift register',16],['4017','Decade counter with 10 decoded outputs',16],['4020','14-stage binary ripple counter',16],['4021','8-stage shift register, parallel or serial in',16],['4022','Octal counter with 8 decoded outputs',16],['4023','Triple 3-input NAND',14],['4024','7-stage binary ripple counter',14],['4025','Triple 3-input NOR',14],['4026','Decade counter with 7-segment outputs',16],['4027','Dual JK flip-flop with set and reset',16],['4028','BCD to decimal decoder',16],['4029','Presettable up/down counter, binary or decade',16],['4040','12-stage binary ripple counter',16],['4042','Quad clocked D latch',16],['4043','Quad NOR R/S latch, three-state',16],['4044','Quad NAND R/S latch, three-state',16],['4049','Hex inverting buffer',16],['4050','Hex buffer',16],['4060','14-stage ripple counter with oscillator',16],['4069','Hex inverter',14],['4070','Quad 2-input XOR',14],['4071','Quad 2-input OR',14],['4072','Dual 4-input OR',14],['4073','Triple 3-input AND',14],['4075','Triple 3-input OR',14],['4077','Quad 2-input XNOR',14],['4081','Quad 2-input AND',14],['4082','Dual 4-input AND',14],['4093','Quad 2-input NAND Schmitt trigger',14],['4094','8-stage shift-and-store bus register',16],['4098','Dual retriggerable monostable',16],['4510','Presettable BCD up/down counter',16],['4511','BCD to 7-segment latch/decoder/driver',16],['4516','Presettable binary up/down counter',16],['4518','Dual BCD up counter',16],['4520','Dual 4-bit binary up counter',16],['4538','Dual retriggerable monostable',16],['4543','BCD to 7-segment latch/decoder/driver for LCDs',16]];
const OTHER_CHIPS=[['28C16','2K×8 EEPROM',24],['555','555 timer',8],['62256','32K×8 static RAM',28],['AT28C256','32K×8 EEPROM',28],['MAX232','Dual RS-232 driver and receiver',16],['W65C02S','8-bit microprocessor (65C02)',40],['W65C22S','Versatile interface adapter (65C22 VIA)',40],['W65C51N','Asynchronous serial interface (65C51 ACIA)',28]];
const CHIPS=[...LS_SUFFIXES.map(n=>({code:'74LS'+n,description:CHIP_FUNCTIONS[n][0],pins:CHIP_FUNCTIONS[n][1],family:'74LS'})),...HC_SUFFIXES.map(n=>({code:'74HC'+n,description:CHIP_FUNCTIONS[n][0],pins:CHIP_FUNCTIONS[n][1],family:'74HC'})),...HC_SUFFIXES.filter(n=>n!=='05').map(n=>({code:'74HCT'+n,description:CHIP_FUNCTIONS[n][0],pins:CHIP_FUNCTIONS[n][1],family:'74HCT'})),...CD_FUNCTIONS.map(([n,description,pins])=>({code:'CD'+n,description,pins,family:'CD4000'})),...OTHER_CHIPS.map(([code,description,pins])=>({code,description,pins,family:'Other'}))];
const PARTS=[
['chip','Chip','Logic & ICs','cpu','DIP logic, timers and memory'],['dip','DIP switch','Inputs','toggle-left','Multi-position binary input'],['resistor','Resistor','Passives','minus','Axial resistor'],['diode','Diode','Semiconductors','arrow-right','Directional semiconductor'],['trimmer','Trimmer','Passives','sliders-horizontal','Variable resistance'],['led','LED','Displays','lightbulb','Single-color indicator'],['rgb','RGB LED','Displays','sun','Three-channel light'],['push','Push button','Inputs','circle','Momentary input'],['ceramic','Ceramic cap','Passives','pause','Non-polarized capacitor'],['electrolytic','Electrolytic','Passives','battery','Polarized capacitor'],['seven','7-segment','Displays','square','Numeric display'],['matrix','LED matrix','Displays','grid-3x3','8 × 8 dot matrix'],['rgbmatrix','RGB matrix','Displays','grid-3x3','RGB dot matrix'],['lcd','Character LCD','Displays','panel-top','Text display'],['slide','Slide switch','Inputs','toggle-right','Slide actuator'],['tact','Tact switch','Inputs','circle-dot','Tactile input'],['onoff','On/off switch','Inputs','power','Maintained switch'],['transistor','Transistor','Semiconductors','git-branch','Three-terminal device'],['module','LED module','Displays','ellipsis','Row of indicators'],['supply','Power supply','Instruments','plug','Adjustable DC source'],['generator','Signal generator','Instruments','activity','Clock and square wave'],['buzzer','Buzzer','Outputs','volume-2','Audio transducer'],['servo','Servo','Outputs','cog','Angular output'],['label','Label','Utilities','type','Board annotation'],['oscillator','Oscillator','Timing','activity','Clock source'],['crystal','Crystal','Timing','radio','Frequency reference'],['vga','VGA monitor','Interfaces','monitor','Video output'],['keyboard','PS/2 keyboard','Interfaces','keyboard','Keyboard interface'],['serial','Serial port','Interfaces','terminal','Serial communication'],['nano','Arduino Nano','Controllers','circuit-board','Compact microcontroller']
].map(([type,name,category,icon,description])=>({type,name,category,icon,description}));
const BOARDS=[['fullplus','Full+'],['full','Full'],['halfplus','Half+'],['half','Half'],['mini','Mini'],['rail','Power rail'],['halfrail','Power rail ½'],['uno','Arduino Uno'],['mega','Arduino Mega']].map(([type,name])=>({type,name,category:'Boards',description:'Board / '+name,icon:'circuit-board'}));

// Educational, pin-level models. X = indeterminate; Z = released output.
const LogicModels=(()=>{
  const X='X',Z='Z',known=x=>x===0||x===1,inv=x=>known(x)?1-x:X;
  const op=(name,values)=>{if(name==='NOT')return inv(values[0]);if(name==='BUF')return values[0];const and=values.includes(0)?0:values.every(x=>x===1)?1:X,or=values.includes(1)?1:values.every(x=>x===0)?0:X;return name==='AND'?and:name==='NAND'?inv(and):name==='OR'?or:name==='NOR'?inv(or):values.every(known)?values.reduce((a,b)=>a^b,0)^(name==='XNOR'?1:0):X;};
  const defs=new Map();
  const define=(key,pins,vcc,gnd,inputs,outputs,evaluate,description,options={})=>defs.set(key,{key,pins,vcc,gnd,inputs:[...new Set(inputs)],outputs:[...new Set(outputs)],evaluate,description,labels:{[vcc]:'VCC',[gnd]:'GND'},...options});
  const gates=(key,name,groups,options={})=>{const inputs=groups.flatMap(g=>g.slice(0,-1)),outputs=groups.map(g=>g.at(-1));define(key,14,14,7,inputs,outputs,i=>Object.fromEntries(groups.map(g=>[g.at(-1),op(name,g.slice(0,-1).map(p=>i[p]))])),`${name} gates. ${options.open?'Open-collector outputs need an external pull-up.':'Outputs follow the Boolean function of the input pins.'}`,{gates:groups,operation:name,...options});};
  const quad=[[1,2,3],[4,5,6],[9,10,8],[12,13,11]],nor=[[2,3,1],[5,6,4],[8,9,10],[11,12,13]],triple=[[1,2,13,12],[3,4,5,6],[9,10,11,8]],dual=[[1,2,4,5,6],[9,10,12,13,8]],hex=[[1,2],[3,4],[5,6],[9,8],[11,10],[13,12]];
  for(const [n,name,groups] of [['00','NAND',quad],['02','NOR',nor],['03','NAND',quad],['04','NOT',hex],['05','NOT',hex],['08','AND',quad],['10','NAND',triple],['11','AND',triple],['14','NOT',hex],['20','NAND',dual],['21','AND',dual],['27','NOR',triple],['30','NAND',[[1,2,3,4,5,6,11,12,8]]],['32','OR',quad],['86','XOR',quad],['132','NAND',quad]])gates(n,name,groups,{open:['03','05'].includes(n),schmitt:['14','132'].includes(n)});
  const cdquad=[[1,2,3],[5,6,4],[8,9,10],[12,13,11]],cdtriple=[[3,4,5,6],[1,2,8,9],[11,12,13,10]],cddual=[[2,3,4,5,1],[9,10,11,12,13]];
  for(const [n,name,groups] of [['4001','NOR',cdquad],['4002','NOR',cddual],['4011','NAND',cdquad],['4012','NAND',cddual],['4023','NAND',cdtriple],['4025','NOR',cdtriple],['4069','NOT',hex],['4070','XOR',cdquad],['4071','OR',cdquad],['4072','OR',cddual],['4073','AND',cdtriple],['4075','OR',cdtriple],['4077','XNOR',cdquad],['4081','AND',cdquad],['4082','AND',cddual],['4093','NAND',cdquad]])gates(n,name,groups,{schmitt:n==='4093'});
  const bits=(i,pins)=>pins.every(p=>known(i[p]))?pins.reduce((v,p,n)=>v|(i[p]<<n),0):null;
  const outBits=(value,pins)=>Object.fromEntries(pins.map((p,n)=>[p,value===null?X:(value>>n)&1]));
  for(const n of ['125','126']){const groups=[[1,2,3],[4,5,6],[10,9,8],[13,12,11]];define(n,14,14,7,groups.flatMap(g=>g.slice(0,2)),groups.map(g=>g[2]),i=>Object.fromEntries(groups.map(([e,a,y])=>[y,i[e]===(n==='125'?1:0)?Z:i[e]===(n==='125'?0:1)?i[a]:X])),'Four independently enabled three-state buffers. Disabled outputs are Z.',{groups});}
  for(const n of ['83','283']){const a=n==='83'?[10,8,3,1]:[5,3,14,12],b=n==='83'?[11,7,4,16]:[6,2,15,11],s=n==='83'?[9,6,2,15]:[4,1,13,10],cin=n==='83'?13:7,cout=n==='83'?14:9,vcc=n==='83'?5:16,gnd=n==='83'?12:8;define(n,16,vcc,gnd,[...a,...b,cin],[...s,cout],i=>{const A=bits(i,a),B=bits(i,b),sum=A===null||B===null||!known(i[cin])?null:A+B+i[cin];return{...outBits(sum,s),[cout]:sum===null?X:(sum>>4)&1};},'Four-bit addition: S = A + B + carry-in; carry-out is the fifth bit.',{a,b,s,cin,cout});}
  define('85',16,16,8,[10,12,13,15,9,11,14,1,2,3,4],[5,6,7],i=>{const a=bits(i,[10,12,13,15]),b=bits(i,[9,11,14,1]);return a===null||b===null?{5:X,6:X,7:X}:a>b?{5:1,6:0,7:0}:a<b?{5:0,6:0,7:1}:{5:i[4],6:i[3],7:i[2]};},'Compares A and B, including cascaded greater/equal/less inputs. For a standalone comparator use I(A=B)=1 and the other cascade inputs=0.');
  for(const n of ['138','238'])define(n,16,16,8,[1,2,3,4,5,6],[15,14,13,12,11,10,9,7],i=>{const address=bits(i,[1,2,3]),enabled=op('AND',[inv(i[4]),inv(i[5]),i[6]]);return Object.fromEntries([15,14,13,12,11,10,9,7].map((p,j)=>[p,enabled===0?(n==='138'?1:0):enabled===X||address===null?X:(+(address===j)^(n==='138'?1:0))]));},'3-to-8 decoder. Two active-low enables and one active-high enable must all be asserted. '+(n==='138'?'Selected output is low.':'Selected output is high.'));
  define('139',16,16,8,[1,2,3,15,14,13],[4,5,6,7,12,11,10,9],i=>{const out={};for(const [e,a,b,pins] of [[1,2,3,[4,5,6,7]],[15,14,13,[12,11,10,9]]]){const v=bits(i,[a,b]);pins.forEach((p,n)=>out[p]=i[e]===1?1:i[e]===X||v===null?X:+(v!==n));}return out;},'Two 2-to-4 decoders, active-low enable and active-low selected output.');
  define('151',16,16,8,[4,3,2,1,15,14,13,12,11,10,9,7],[5,6],i=>{const s=bits(i,[11,10,9]),v=i[7]===1?0:i[7]===X||s===null?X:i[[4,3,2,1,15,14,13,12][s]];return{5:v,6:inv(v)};},'Selects one of eight inputs. Strobe high forces Y low and its complement high.');
  define('153',16,16,8,[1,2,3,4,5,6,10,11,12,13,14,15],[7,9],i=>{const s=bits(i,[14,2]);return{7:i[1]===1?0:i[1]===X||s===null?X:i[[6,5,4,3][s]],9:i[15]===1?0:i[15]===X||s===null?X:i[[10,11,12,13][s]]};},'Dual 4-to-1 selector with shared address and separate active-low enables.');
  for(const n of ['157','257'])define(n,16,16,8,[1,2,3,5,6,11,10,14,13,15],[4,7,9,12],i=>Object.fromEntries([[2,3,4],[5,6,7],[11,10,9],[14,13,12]].map(([a,b,y])=>[y,i[15]===1?(n==='257'?Z:0):i[15]===X?X:i[1]===0?i[a]:i[1]===1?i[b]:i[a]===i[b]?i[a]:X])),'Quad 2-to-1 selector. '+(n==='257'?'Disable releases all outputs.':'Disable forces all outputs low.'));
  const buffer20=(n,input,output,enables,invert=false)=>define(n,20,20,10,[...input,...enables],output,i=>Object.fromEntries(output.map((p,j)=>[p,i[enables.length===1?enables[0]:enables[Math.floor(j/4)]]===1?Z:i[enables.length===1?enables[0]:enables[Math.floor(j/4)]]===0?(invert?inv(i[input[j]]):i[input[j]]):X])),'Octal three-state '+(invert?'inverting ':'')+'buffer. Disabled outputs are electrically released.');
  buffer20('244',[2,4,6,8,11,13,15,17],[18,16,14,12,9,7,5,3],[1,19]);buffer20('240',[2,4,6,8,11,13,15,17],[18,16,14,12,9,7,5,3],[1,19],true);buffer20('541',[2,3,4,5,6,7,8,9],[18,17,16,15,14,13,12,11],[1]);
  // Both enables on the 541 must be low.
  const b541=defs.get('541'),b541eval=b541.evaluate;b541.inputs.push(19);b541.evaluate=i=>i[19]===1?Object.fromEntries(b541.outputs.map(p=>[p,Z])):i[19]===0?b541eval(i):Object.fromEntries(b541.outputs.map(p=>[p,X]));
  define('245',20,20,10,[1,19,...Array.from({length:8},(_,i)=>i+2),...Array.from({length:8},(_,i)=>18-i)],Array.from({length:16},(_,i)=>i<8?i+2:26-i),i=>{const out={};for(let n=0;n<8;n++){const a=n+2,b=18-n;out[a]=Z;out[b]=Z;if(i[19]===0){if(i[1]===1)out[b]=i[a];else if(i[1]===0)out[a]=i[b];else out[a]=out[b]=X;}}return out;},'Bidirectional octal bus. DIR high drives A to B; DIR low drives B to A. /OE high disconnects both buses.',{bidirectional:true});
  const edge=(now,old,p,fall=false)=>fall?old[p]===1&&now[p]===0:old[p]===0&&now[p]===1;
  define('74',14,14,7,[1,2,3,4,10,11,12,13],[5,6,8,9],(i,s={},prev={},advance=false)=>{const out={},next={...s};for(const [clr,d,clk,pre,q,nq] of [[1,2,3,4,5,6],[13,12,11,10,9,8]]){let v=s[q]??X;if(i[clr]===0&&i[pre]===0){out[q]=out[nq]=1;next[q]=X;continue;}if(i[clr]===0)v=0;else if(i[pre]===0)v=1;else if(i[clr]!==1||i[pre]!==1)v=X;else if(advance&&edge(i,prev,clk))v=i[d];out[q]=v;out[nq]=inv(v);next[q]=v;}return{out,next};},'Dual D flip-flop. D is sampled on a rising clock edge. /CLR and /PRE are asynchronous; asserting both is an invalid stored state.',{sequential:true,stateTable:[['/CLR','/PRE','CLK','D','Q next'],['0','1','—','—','0'],['1','0','—','—','1'],['0','0','—','—','invalid'],['1','1','↑','0','0'],['1','1','↑','1','1'],['1','1','no edge','—','hold']],labels:{1:'/CLR1',2:'D1',3:'CLK1',4:'/PRE1',5:'Q1',6:'/Q1',7:'GND',8:'/Q2',9:'Q2',10:'/PRE2',11:'CLK2',12:'D2',13:'/CLR2',14:'VCC'}});
  define('4013',14,14,7,[3,4,5,6,8,9,10,11],[1,2,12,13],(i,s={},prev={},advance=false)=>{const out={},next={...s};for(const [clk,r,d,set,q,nq] of [[3,4,5,6,1,2],[11,10,9,8,13,12]]){let v=s[q]??X;if(i[r]===1&&i[set]===1){out[q]=out[nq]=1;next[q]=X;continue;}if(i[r]===1)v=0;else if(i[set]===1)v=1;else if(i[r]!==0||i[set]!==0)v=X;else if(advance&&edge(i,prev,clk))v=i[d];out[q]=v;out[nq]=inv(v);next[q]=v;}return{out,next};},'Dual rising-edge D flip-flop with active-high asynchronous SET and RESET.',{sequential:true});
  const register=(n,count,input,output,clk,clr,en,oe,latch=false)=>define(n,count,count,count/2,[...input,clk,...(clr?[clr]:[]),...(en?[en]:[]),...(oe?[oe]:[])],output,(i,s={},prev={},advance=false)=>{let v=s.value??null;if(clr&&i[clr]===0)v=0;else if((!clr||i[clr]===1)&&(!en||i[en]===0)&&(latch?i[clk]===1:advance&&edge(i,prev,clk)))v=bits(i,input);const out=oe&&i[oe]===1?Object.fromEntries(output.map(p=>[p,Z])):outBits(v,output);return{out,next:{value:v}};},`${input.length}-bit ${latch?'transparent latch':'rising-edge register'}. ${clr?'Active-low asynchronous clear. ':''}${oe?'Active-low output enable.':''}`,{sequential:true});
  register('174',16,[3,4,6,11,13,14],[2,5,7,10,12,15],9,1);register('175',16,[4,5,12,13],[2,7,10,15],9,1);register('273',20,[3,4,7,8,13,14,17,18],[2,5,6,9,12,15,16,19],11,1);register('374',20,[3,4,7,8,13,14,17,18],[2,5,6,9,12,15,16,19],11,null,null,1);register('373',20,[3,4,7,8,13,14,17,18],[2,5,6,9,12,15,16,19],11,null,null,1,true);register('377',20,[3,4,7,8,13,14,17,18],[2,5,6,9,12,15,16,19],11,null,1);register('574',20,[2,3,4,5,6,7,8,9],[19,18,17,16,15,14,13,12],11,null,null,1);register('573',20,[2,3,4,5,6,7,8,9],[19,18,17,16,15,14,13,12],11,null,null,1,true);
  for(const n of ['161','163'])define(n,16,16,8,[1,2,3,4,5,6,7,9,10],[11,12,13,14,15],(i,s={},prev={},advance=false)=>{let v=s.value??null;if(n==='161'&&i[1]===0)v=0;if(advance&&edge(i,prev,2)){if(i[1]===0)v=0;else if(i[9]===0)v=bits(i,[3,4,5,6]);else if(i[9]===1&&i[7]===1&&i[10]===1)v=v===null?null:(v+1)&15;}return{out:{...outBits(v,[14,13,12,11]),15:v===null?X:op('AND',[+(v===15),i[10]])},next:{value:v}};},`Four-bit binary counter. ${n==='161'?'Asynchronous':'Synchronous'} /CLR; synchronous parallel /LOAD; both enables must be high to count.`,{sequential:true});
  define('164',14,14,7,[1,2,8,9],[3,4,5,6,10,11,12,13],(i,s={},prev={},advance=false)=>{let v=s.value??null;if(i[9]===0)v=0;else if(i[9]===1&&advance&&edge(i,prev,8)){const bit=op('AND',[i[1],i[2]]);v=v===null||!known(bit)?null:((v<<1)|bit)&255;}return{out:outBits(v,[3,4,5,6,10,11,12,13]),next:{value:v}};},'8-bit serial-in register; serial inputs are ANDed. Rising-edge shift; /CLR resets asynchronously.',{sequential:true});
  define('595',16,16,8,[10,11,12,13,14],[1,2,3,4,5,6,7,9,15],(i,s={},prev={},advance=false)=>{let shift=s.shift??null,latch=s.latch??null;if(i[10]===0)shift=0;else if(i[10]===1&&advance&&edge(i,prev,11))shift=shift===null||!known(i[14])?null:((shift<<1)|i[14])&255;if(advance&&edge(i,prev,12))latch=s.shift??null;return{out:{...(i[13]===1?Object.fromEntries([15,1,2,3,4,5,6,7].map(p=>[p,Z])):i[13]===0?outBits(latch,[15,1,2,3,4,5,6,7]):Object.fromEntries([15,1,2,3,4,5,6,7].map(p=>[p,X]))),9:shift===null?X:(shift>>7)&1},next:{shift,latch}};},'SER shifts on rising SRCLK; RCLK copies the previous shift register to the output latch. /SRCLR resets only the shift register. /OE high releases outputs.',{sequential:true});
  for(const [n,mod,pins] of [['4017',10,[3,2,4,7,10,1,5,6,9,11]],['4022',8,[2,1,3,7,11,4,5,10]]])define(n,16,16,8,[13,14,15],[...pins,12],(i,s={},prev={},advance=false)=>{let v=s.value??null;if(i[15]===1)v=0;else if(i[15]===0&&i[13]===0&&advance&&edge(i,prev,14))v=v===null?null:(v+1)%mod;return{out:{...Object.fromEntries(pins.map((p,j)=>[p,v===null?X:+(v===j)])),12:v===null?X:+(v<mod/2)},next:{value:v}};},`Decoded ${mod}-state counter; RESET high selects Q0; rising CLOCK counts while CLOCK INHIBIT is low.`,{sequential:true});
  const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  define('4511',16,16,8,[1,2,3,4,5,6,7],[9,10,11,12,13,14,15],(i,s={})=>{let v=s.value??null;if(i[5]===0)v=bits(i,[7,1,2,6]);const out={};for(const [letter,pin] of Object.entries({a:13,b:12,c:11,d:10,e:9,f:15,g:14}))out[pin]=i[3]===0?1:i[4]===0?0:i[3]!==1||i[4]!==1||v===null?X:+(v<10&&segments[v].includes(letter));return{out,next:{value:v}};},'BCD to common-cathode 7-segment decoder. /LT low lights all segments; /BL low blanks them; LE high stores the previous BCD input.',{sequential:true});
  gates('01','NAND',nor,{open:true});
  define('47',16,16,8,[1,2,3,4,5,6,7],[9,10,11,12,13,14,15],i=>{const v=bits(i,[7,1,2,6]),out={};for(const [letter,pin]of Object.entries({a:13,b:12,c:11,d:10,e:9,f:15,g:14}))out[pin]=i[4]===0?1:i[3]===0?0:i[3]!==1||i[4]!==1||v===null?X:v===0&&i[5]===0?1:v<10?+!segments[v].includes(letter):X;return out;},'BCD decoder for common-anode displays. Segment outputs are open collector and active low. /LT tests the lamps; /BI blanks them; /RBI can blank zero.',{open:true});
  const jk=(n,count,vcc,gnd,groups)=>define(n,count,vcc,gnd,groups.flatMap(g=>g.slice(0,-2).filter(Boolean)),groups.flatMap(g=>g.slice(-2)),(i,s={},prev={},advance=false)=>{const out={},next={...s};for(const [clk,j,k,clear,preset,q,nq]of groups){let value=s[q]??X;if(i[clear]===0&&preset&&i[preset]===0){out[q]=out[nq]=1;next[q]=X;continue;}if(i[clear]===0)value=0;else if(preset&&i[preset]===0)value=1;else if(i[clear]!==1||preset&&i[preset]!==1)value=X;else if(advance&&edge(i,prev,clk,true)){if(i[j]===0&&i[k]===0){}else if(i[j]===0&&i[k]===1)value=0;else if(i[j]===1&&i[k]===0)value=1;else if(i[j]===1&&i[k]===1)value=inv(value);else value=X;}out[q]=value;out[nq]=inv(value);next[q]=value;}return{out,next};},'Dual falling-edge JK flip-flop. J/K = 00 holds, 01 resets, 10 sets, 11 toggles. Clear and preset are asynchronous and active low.',{sequential:true,stateTable:[['J','K','CLK','Q next'],['0','0','↓','hold'],['0','1','↓','0'],['1','0','↓','1'],['1','1','↓','NOT Q']]});
  jk('73',14,4,11,[[1,14,3,2,null,12,13],[5,7,10,6,null,9,8]]);jk('107',14,14,7,[[12,1,4,13,null,3,2],[9,8,11,10,null,5,6]]);jk('112',16,16,8,[[1,3,2,15,4,5,6],[13,11,12,14,10,9,7]]);jk('76',16,5,13,[[1,4,16,3,2,15,14],[6,9,12,8,7,11,10]]);
  define('75',16,5,12,[2,3,6,7,4,13],[1,8,9,10,11,14,15,16],(i,s={})=>{const next={...s},out={};for(const [d,e,q,nq]of [[2,13,16,1],[3,13,15,14],[6,4,10,11],[7,4,9,8]]){const value=i[e]===1?i[d]:i[e]===0?s[q]??X:X;next[q]=value;out[q]=value;out[nq]=inv(value);}return{out,next};},'Four transparent D latches, two shared active-high latch enables. Data is held while enable is low.',{sequential:true});
  define('165',16,16,8,[1,2,3,4,5,6,10,11,12,13,14,15],[7,9],(i,s={},prev={},advance=false)=>{let value=s.value??null;if(i[1]===0)value=bits(i,[11,12,13,14,3,4,5,6]);else if(i[1]===1&&i[15]===0&&advance&&edge(i,prev,2))value=value===null||!known(i[10])?null:((value<<1)|i[10])&255;const q=value===null?X:(value>>7)&1;return{out:{9:q,7:inv(q)},next:{value}};},'Parallel-in serial-out register. /PL low loads A–H. A rising clock shifts SER when clock inhibit is low.',{sequential:true});
  define('193',16,16,8,[1,4,5,9,10,11,14,15],[2,3,6,7,12,13],(i,s={},prev={},advance=false)=>{let value=s.value??null;if(i[14]===1)value=0;else if(i[11]===0)value=bits(i,[15,1,10,9]);else if(i[14]===0&&i[11]===1&&advance){if(edge(i,prev,5)&&i[4]===1)value=value===null?null:(value+1)&15;else if(edge(i,prev,4)&&i[5]===1)value=value===null?null:(value+15)&15;}return{out:{...outBits(value,[3,2,6,7]),12:value===null?X:inv(op('AND',[+(value===15),inv(i[5])])),13:value===null?X:inv(op('AND',[+(value===0),inv(i[4])]))},next:{value}};},'Binary up/down counter with separate rising-edge clocks. The inactive clock must stay high. MR high resets; /LOAD low presets asynchronously.',{sequential:true});
  for(const [n,count,pins]of [['4020',14,[[1,9],[4,7],[5,5],[6,4],[7,6],[8,13],[9,12],[10,14],[11,15],[12,1],[13,2],[14,3]]],['4040',12,[[1,9],[2,7],[3,6],[4,5],[5,3],[6,2],[7,4],[8,13],[9,12],[10,14],[11,15],[12,1]]],['4024',7,[[1,12],[2,11],[3,9],[4,6],[5,5],[6,4],[7,3]]]]){const size=n==='4024'?14:16,clk=n==='4024'?1:10,reset=n==='4024'?2:11;define(n,size,size,size/2,[clk,reset],pins.map(p=>p[1]),(i,s={},prev={},advance=false)=>{let value=s.value??null;if(i[reset]===1)value=0;else if(i[reset]===0&&advance&&edge(i,prev,clk,true))value=value===null?null:(value+1)%(2**count);return{out:Object.fromEntries(pins.map(([bit,pin])=>[pin,value===null?X:(value>>(bit-1))&1])),next:{value}};},`${count}-stage ripple counter. A falling clock edge increments the count; RESET high clears it. Propagation delay is not modeled.`,{sequential:true});}
  define('4028',16,16,8,[10,11,12,13],[1,2,3,4,5,6,7,9,14,15],i=>{const value=bits(i,[10,13,12,11]);return Object.fromEntries([3,14,2,15,1,6,7,4,9,5].map((p,n)=>[p,value===null?X:+(value===n)]));},'BCD-to-decimal decoder. Exactly one output is high for inputs 0–9. Inputs 10–15 leave all outputs low.');
  for(const [n,name]of[['4049','NOT'],['4050','BUF']])define(n,16,1,8,[3,5,7,9,11,14],[2,4,6,10,12,15],i=>Object.fromEntries([[3,2],[5,4],[7,6],[9,10],[11,12],[14,15]].map(([a,y])=>[y,op(name,[i[a]])])),'Six '+(name==='NOT'?'inverting':'non-inverting')+' buffers. Supply pins differ from a standard 14-pin hex gate: VDD=1, VSS=8.',{gates:[[3,2],[5,4],[7,6],[9,10],[11,12],[14,15]],operation:name});
  const memory=(code,size,address,data,ce,oe,we,erased)=>define(code,size,size,size/2,[...address,...data,ce,oe,we],data,(i,s={},prev={},advance=false)=>{const addressValue=bits(i,address),bytes={...(s.bytes||{})};if(advance&&i[ce]===0&&prev[we]===0&&i[we]===1&&addressValue!==null){const value=bits(i,data);if(value!==null)bytes[addressValue]=value;}const value=addressValue===null?null:bytes[addressValue]??erased;return{out:i[ce]===1||i[oe]===1||i[we]===0?Object.fromEntries(data.map(p=>[p,Z])):i[ce]===0&&i[oe]===0&&i[we]===1?outBits(value,data):Object.fromEntries(data.map(p=>[p,X])),next:{bytes}};},'Byte-addressable memory model. /CE and /OE low enable reads; a rising /WE edge commits a byte while selected. EEPROM defaults to FF; uninitialized SRAM reads X. Access and programming delays are omitted.',{sequential:true,bidirectional:true});
  memory('28C16',24,[8,7,6,5,4,3,2,1,23,22,19],[9,10,11,13,14,15,16,17],18,20,21,255);memory('62256',28,[10,9,8,7,6,5,4,3,25,24,21,23,2,26,1],[11,12,13,15,16,17,18,19],20,22,27,null);memory('AT28C256',28,[10,9,8,7,6,5,4,3,25,24,21,23,2,26,1],[11,12,13,15,16,17,18,19],20,22,27,255);
  define('173',16,16,8,[1,2,7,9,10,11,12,13,14,15],[3,4,5,6],(i,s={},prev={},advance=false)=>{let value=s.value??null;if(i[15]===1)value=0;else if(i[15]===0&&i[9]===0&&i[10]===0&&advance&&edge(i,prev,7))value=bits(i,[14,13,12,11]);return{out:i[1]===1||i[2]===1?Object.fromEntries([3,4,5,6].map(p=>[p,Z])):i[1]===0&&i[2]===0?outBits(value,[3,4,5,6]):Object.fromEntries([3,4,5,6].map(p=>[p,X])),next:{value}};},'4-bit D register. MR high resets; rising CP captures D when both data enables are low. Both output enables must be low to drive Q.',{sequential:true});
  define('148',16,16,8,[1,2,3,4,5,10,11,12,13],[6,7,9,14,15],i=>{if(i[5]===1)return{6:1,7:1,9:1,14:1,15:1};const pins=[10,11,12,13,1,2,3,4];let value=-1;for(let j=7;j>=0;j--){if(i[pins[j]]===0){value=j;break;}if(i[pins[j]]!==1)return{6:X,7:X,9:X,14:X,15:X};}if(i[5]!==0)return{6:X,7:X,9:X,14:X,15:X};return{...Object.fromEntries([9,7,6].map((p,n)=>[p,value<0?1:1-((value>>n)&1)])),14:value<0?1:0,15:value<0?0:1};},'8-to-3 priority encoder with active-low inputs and outputs. Input 7 has highest priority. EI low enables; GS low identifies an asserted input; EO low enables a lower-priority stage.');
  define('4015',16,16,8,[1,6,7,9,14,15],[2,3,4,5,10,11,12,13],(i,s={},prev={},advance=false)=>{const next={},out={};for(const [clk,reset,data,pins,key]of[[9,6,7,[5,4,3,10],'a'],[1,14,15,[13,12,11,2],'b']]){let value=s[key]??null;if(i[reset]===1)value=0;else if(i[reset]===0&&advance&&edge(i,prev,clk))value=value===null||!known(i[data])?null:((value<<1)|i[data])&15;Object.assign(out,outBits(value,pins));next[key]=value;}return{out,next};},'Two independent four-stage shift registers. Each shifts on its own rising clock edge and has an active-high asynchronous reset.',{sequential:true});
  define('4027',16,16,8,[3,4,5,6,7,9,10,11,12,13],[1,2,14,15],(i,s={},prev={},advance=false)=>{const out={},next={...s};for(const [clk,reset,k,j,set,q,nq]of[[3,4,5,6,7,1,2],[13,12,11,10,9,15,14]]){let value=s[q]??X;if(i[set]===1&&i[reset]===1){out[q]=out[nq]=1;next[q]=X;continue;}if(i[set]===1)value=1;else if(i[reset]===1)value=0;else if(i[set]!==0||i[reset]!==0)value=X;else if(advance&&edge(i,prev,clk)){if(i[j]===0&&i[k]===0){}else if(i[j]===1&&i[k]===0)value=1;else if(i[j]===0&&i[k]===1)value=0;else if(i[j]===1&&i[k]===1)value=inv(value);else value=X;}out[q]=value;out[nq]=inv(value);next[q]=value;}return{out,next};},'Dual rising-edge JK flip-flop with active-high asynchronous SET and RESET. J/K = 11 toggles.',{sequential:true});
  for(const n of ['4029','4510','4516'])define(n,16,16,8,[1,3,4,5,9,10,12,13,15],[2,6,7,11,14],(i,s={},prev={},advance=false)=>{let value=s.value??null;const modulus=n==='4510'?10:n==='4516'?16:i[9]===1?16:i[9]===0?10:null;if(n!=='4029'&&i[9]===1)value=0;else if(i[1]===1)value=bits(i,[4,12,13,3]);else if(i[1]===0&&i[5]===0&&advance&&edge(i,prev,15)){if(value===null||modulus===null||!known(i[10]))value=null;else value=(value+(i[10]?1:modulus-1))%modulus;}const terminal=value===null||modulus===null||!known(i[10])?X:+(i[10]?value===modulus-1:value===0);return{out:{...outBits(value,[6,11,14,2]),7:inv(op('AND',[terminal,inv(i[5])]))},next:{value}};},'Presettable up/down counter. PE high loads the jam inputs; CI low enables rising-edge counting. '+(n==='4029'?'B/D selects binary (high) or decade (low).':'RESET high clears the count.'),{sequential:true});
  for(const n of ['4518','4520'])define(n,16,16,8,[1,2,7,9,10,15],[3,4,5,6,11,12,13,14],(i,s={},prev={},advance=false)=>{const out={},next={};for(const [clk,en,reset,pins,key]of [[1,2,7,[3,4,5,6],'a'],[9,10,15,[11,12,13,14],'b']]){let value=s[key]??null;if(i[reset]===1)value=0;else if(i[reset]===0&&advance&&(edge(i,prev,clk)&&i[en]===1||edge(i,prev,en,true)&&i[clk]===0))value=value===null?null:(value+1)%(n==='4518'?10:16);Object.assign(out,outBits(value,pins));next[key]=value;}return{out,next};},'Two independent '+(n==='4518'?'decade':'binary')+' counters. Reset is active high. Count on rising clock with ENABLE high, or falling ENABLE with clock low.',{sequential:true});
  define('4094',16,16,8,[1,2,3,15],[4,5,6,7,9,10,11,12,13,14],(i,s={},prev={},advance=false)=>{let shift=s.shift??null,latch=s.latch??null,serial=s.serial??X;if(advance&&edge(i,prev,3))shift=shift===null||!known(i[2])?null:((shift<<1)|i[2])&255;if(advance&&edge(i,prev,3,true))serial=shift===null?X:(shift>>7)&1;if(i[1]===1)latch=shift;return{out:{...(i[15]===0?Object.fromEntries([4,5,6,7,14,13,12,11].map(p=>[p,Z])):i[15]===1?outBits(latch,[4,5,6,7,14,13,12,11]):Object.fromEntries([4,5,6,7,14,13,12,11].map(p=>[p,X]))),9:shift===null?X:(shift>>7)&1,10:serial},next:{shift,latch,serial}};},'Eight-stage serial shift register with transparent-high STROBE storage latches. OE high enables parallel outputs. QS follows the final shift stage; Q′S updates on the falling clock edge.',{sequential:true});
  for(const [n,mod,pins]of [['4017',10,[3,2,4,7,10,1,5,6,9,11]],['4022',8,[2,1,3,7,11,4,5,10]]])defs.get(n).evaluate=(i,s={},prev={},advance=false)=>{let value=s.value??null;if(i[15]===1)value=0;else if(i[15]===0&&advance&&(edge(i,prev,14)&&i[13]===0||edge(i,prev,13,true)&&i[14]===1))value=value===null?null:(value+1)%mod;return{out:{...Object.fromEntries(pins.map((p,j)=>[p,value===null?X:+(value===j)])),12:value===null?X:+(value<mod/2)},next:{value}};};
  const vector=(s,key,n)=>Array.isArray(s[key])?s[key].slice():Array(n).fill(X),vectorOutputs=(q,pins)=>Object.fromEntries(pins.map((p,n)=>[p,q[n]]));
  defs.get('164').evaluate=(i,s={},prev={},advance=false)=>{let q=vector(s,'bits',8);if(i[9]===0)q.fill(0);else if(i[9]===1&&advance&&edge(i,prev,8))q=[op('AND',[i[1],i[2]]),...q.slice(0,7)];return{out:vectorOutputs(q,[3,4,5,6,10,11,12,13]),next:{bits:q}};};
  defs.get('165').evaluate=(i,s={},prev={},advance=false)=>{let q=vector(s,'bits',8);if(i[1]===0)q=[11,12,13,14,3,4,5,6].map(p=>i[p]);else if(i[1]===1&&i[15]===0&&advance&&edge(i,prev,2))q=[i[10],...q.slice(0,7)];return{out:{9:q[7],7:inv(q[7])},next:{bits:q}};};
  defs.get('595').evaluate=(i,s={},prev={},advance=false)=>{let shift=vector(s,'shiftBits',8),latch=vector(s,'latchBits',8);const old=shift.slice();if(i[10]===0)shift.fill(0);else if(i[10]===1&&advance&&edge(i,prev,11))shift=[i[14],...shift.slice(0,7)];if(advance&&edge(i,prev,12))latch=old;return{out:{...vectorOutputs(i[13]===1?Array(8).fill(Z):i[13]===0?latch:Array(8).fill(X),[15,1,2,3,4,5,6,7]),9:shift[7]},next:{shiftBits:shift,latchBits:latch}};};
  defs.get('4094').evaluate=(i,s={},prev={},advance=false)=>{let shift=vector(s,'shiftBits',8),latch=vector(s,'latchBits',8),serial=s.serial??X;if(advance&&edge(i,prev,3))shift=[i[2],...shift.slice(0,7)];if(advance&&edge(i,prev,3,true))serial=shift[7];if(i[1]===1)latch=shift.slice();return{out:{...vectorOutputs(i[15]===0?Array(8).fill(Z):i[15]===1?latch:Array(8).fill(X),[4,5,6,7,14,13,12,11]),9:shift[7],10:serial},next:{shiftBits:shift,latchBits:latch,serial}};};
  defs.get('4015').evaluate=(i,s={},prev={},advance=false)=>{const next={},out={};for(const [clk,reset,data,pins,key]of[[9,6,7,[5,4,3,10],'a'],[1,14,15,[13,12,11,2],'b']]){let q=vector(s,key,4);if(i[reset]===1)q.fill(0);else if(i[reset]===0&&advance&&edge(i,prev,clk))q=[i[data],...q.slice(0,3)];Object.assign(out,vectorOutputs(q,pins));next[key]=q;}return{out,next};};
  for(const m of defs.values()){for(const pin of m.inputs)if(!m.labels[pin])m.labels[pin]='IN '+pin;for(const pin of m.outputs)if(!m.labels[pin]||m.labels[pin].startsWith('IN '))m.labels[pin]='OUT '+pin;for(const [j,g]of (m.gates||[]).entries()){for(const [k,pin]of g.slice(0,-1).entries())m.labels[pin]=(j+1)+String.fromCharCode(65+k);m.labels[g.at(-1)]=(j+1)+'Y';}}
  const normalize=code=>String(code).replace(/^74(?:LS|HCT|HC)/,'').replace(/^CD/,'');
  const get=code=>defs.get(normalize(code))||null;
  const truth=code=>{const m=get(code);if(!m)return null;if(m.stateTable)return m.stateTable;if(m.sequential)return[['Control','Action'],['Clock edge','Capture / shift / count'],['Reset asserted','Reset stored state'],['No active edge','Hold previous state']];if(m.gates){const n=m.gates[0].length-1;return[[...Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),'Y'],...Array.from({length:2**n},(_,v)=>{const b=Array.from({length:n},(_,j)=>(v>>(n-j-1))&1);return[...b,op(m.operation,b)];})];}return null;};
  const forPart=p=>{if(p.code!=='CUSTOM')return get(p.code);const input=String(p.logicInputs||'1,2').split(',').map(Number),output=Number(p.logicOutput||3),table=p.logicBits||'1110';if(input.length<1||input.length>6||input.some(pin=>!Number.isInteger(pin)||pin<1||pin>p.pins||[7,14,output].includes(pin))||new Set(input).size!==input.length||![...table].every(x=>'01XZ'.includes(x))||table.length!==2**input.length||!Number.isInteger(output)||output<1||output>p.pins||[7,14].includes(output))return null;return{pins:p.pins,vcc:14,gnd:7,inputs:input,outputs:[output],description:'User-defined combinational truth table, ordered from all-zero inputs to all-one inputs. VCC=14, GND=7.',labels:{14:'VCC',7:'GND'},evaluate:i=>{if(!input.every(pin=>known(i[pin])))return{[output]:X};const row=input.reduce((v,pin)=>(v<<1)|i[pin],0),value=table[row];return{[output]:'01'.includes(value)?Number(value):value};}};};
  return{get,forPart,truth,op,known,inv,bits,outBits,edge,X,Z,definitions:defs};
})();

// Strict bench-supply policy used by the interactive creator. Standalone solver
// callers may still model independent signal sources by omitting the policy.
function circuitSupplyDomains(scene){
  const parts=scene.parts,boardNodes=new Set(scene.boardNodes||[]),issues=[],supplies=[];
  const touches=(node,owner)=>boardNodes.has(node)||parts.some(p=>p.id!==owner&&p.type!=='supply'&&Object.values(p.nodes).includes(node));
  const powerLinks=new Map(),returnLinks=new Map();
  const link=(a,b,both=true)=>{if(!a||!b)return;for(const [map,from,to]of [[powerLinks,a,b],[returnLinks,b,a]]){if(!map.has(from))map.set(from,new Set());map.get(from).add(to);if(both){if(!map.has(to))map.set(to,new Set());map.get(to).add(from);}}};
  for(const p of parts){const n=p.nodes;const researched=globalThis.CircuitDevices?.get(p.type);if(researched?.links){for(const [a,b,both=true]of researched.links)link(n[a],n[b],both);}if(isAVRArduinoBoard(p))link(n['5V'],n['3V3'],false);else if(p.type==='resistor')link(n['1'],n['2']);else if(p.type==='trimmer'){link(n['1'],n['2']);link(n['2'],n['3']);}else if(p.type==='diode')link(n['1'],n['2'],false);else if(p.type==='dip'){for(let j=1;j<=4;j++)if(p.value&(1<<(j-1)))link(n[j],n[9-j]);}else if(p.type==='push'||p.type==='tact'){link(n['1'],n['3']);link(n['2'],n['4']);if(p.value)link(n['1'],n['2']);}else if(p.type==='slide')link(n['2'],n[p.value?'3':'1']);else if(p.type==='onoff'&&p.value)link(n['1'],n['2']);}
  const walk=(start,blocked,map)=>{const visited=new Set([start]),queue=[start];while(queue.length){const node=queue.pop();for(const next of map.get(node)||[])if(next!==blocked&&!visited.has(next)){visited.add(next);queue.push(next);}}return visited;};
  const sources=parts.filter(p=>p.type==='supply'||globalThis.CircuitDevices?.get(p.type)?.isPowerSource);if(!sources.length)issues.push({level:'error',part:'Power',message:'Add a power supply or battery. Logic inputs and signal generators do not replace circuit power.'});
  for(const p of sources){const plus=p.nodes['+'],minus=p.nodes['-'];let message='';if(p.enabled===false||!Number.isFinite(Number(p.value))||Number(p.value)<=0)message='Enable a positive output voltage on the power supply.';else if(!plus||!minus||!touches(plus,p.id)&&!touches(minus,p.id))message='Connect supply + to the positive rail and supply − to the return rail.';else if(plus===minus)message='Supply + and − are shorted together. Use separate rails.';else if(!touches(plus,p.id))message='Connect the supply + terminal to the circuit’s positive rail.';else if(!touches(minus,p.id))message='Connect the supply − terminal to the circuit’s return rail.';
    if(message)issues.push({level:'error',part:p.id,message});else supplies.push({id:p.id,plus,minus,voltage:Number(p.value),positive:walk(plus,minus,powerLinks),negative:walk(minus,plus,returnLinks)});
  }
  return{required:true,ready:supplies.length>0,supplies,issues,allowsSignal:negative=>supplies.some(s=>s.negative.has(negative)),allowsDevice:(positive,negative)=>supplies.some(s=>s.positive.has(positive)&&s.negative.has(negative))};
}

class BreadboardSimulator {
  constructor(){this.states={};this.voltages={};this.reachable=new Set();this.result=null;this.time=0;}
  reset(){this.states={};this.protocolStates={};this.voltages={};this.reachable=new Set();this.result=null;this.time=0;}
  solve(scene,dt=0,time=this.time){
    globalThis.CircuitDevices?.bindProtocols?.(scene,this);const policy=scene.requireBenchSupply?circuitSupplyDomains(scene):null;if(policy&&!policy.ready){this.states={};this.voltages={};this.reachable=new Set();}
    const devicePowered=(a,b)=>!policy||policy.allowsDevice(a,b);
    const parts=scene.parts,ground=scene.ground||'__ground',allNodes=[...new Set(parts.flatMap(p=>Object.values(p.nodes)))].filter(x=>x!==ground),index=new Map(allNodes.map((n,i)=>[n,i])),N=allNodes.length;
    const deviceScratch={},stateBefore=this.states,volts={...this.voltages,[ground]:0};let reachable=new Set(this.reachable);reachable.add(ground);let final=[],nextStates={},pinReadings={},iterations=0,converged=false;
    const voltage=n=>volts[n]??0;
    const read=(p,pin,gnd=p.nodes[LogicModels.forPart(p)?.gnd]||ground)=>{const n=p.nodes[pin];if(!n||!reachable.has(n)||!reachable.has(gnd))return'X';const v=voltage(n)-voltage(gnd),vcc=p.nodes[LogicModels.forPart(p)?.vcc],supply=vcc?voltage(vcc)-voltage(gnd):5,ttl=/^74(?:LS|HCT)/.test(p.code||'');const low=ttl?.8:.3*supply,high=ttl?2:.7*supply;if(LogicModels.forPart(p)?.schmitt&&v>low&&v<high){const old=stateBefore[p.id]?.prev?.[pin];return LogicModels.known(old)?old:'X';}return v<=low?0:v>=high?1:'X';};
    for(let iteration=0;iteration<48;iteration++){
      iterations++;const matrix=Array.from({length:N},()=>new Float64Array(N+1)),branches=[],adj=new Map(),driveStates=[];nextStates={};pinReadings={};
      for(let i=0;i<N;i++)matrix[i][i]=1e-10;
      const connect=(a,b)=>{if(!adj.has(a))adj.set(a,new Set());if(!adj.has(b))adj.set(b,new Set());adj.get(a).add(b);adj.get(b).add(a);};
      const stamp=(a,b,g,offset=0,meta={})=>{if(!a||!b||!Number.isFinite(g)||g<=0)return;const ai=index.get(a),bi=index.get(b);if(ai!==undefined){matrix[ai][ai]+=g;matrix[ai][N]+=g*offset;if(bi!==undefined)matrix[ai][bi]-=g;}if(bi!==undefined){matrix[bi][bi]+=g;matrix[bi][N]-=g*offset;if(ai!==undefined)matrix[bi][ai]-=g;}if(g>1e-9)connect(a,b);branches.push({a,b,g,offset,...meta});};
      const resistor=(p,a,b,r,meta={})=>stamp(p.nodes[a],p.nodes[b],1/Math.max(.05,r),0,{part:p.id,...meta});
      const diode=(p,a,b,vf=2,r=10,channel='')=>{const an=p.nodes[a],ca=p.nodes[b],v=voltage(an)-voltage(ca),on=v>vf||final.some(b=>b.part===p.id&&b.channel===channel&&b.diode&&b.current>0&&v>vf-.01);stamp(an,ca,on?1/r:1e-12,on?vf:0,{part:p.id,diode:true,vf,channel});};
      for(const p of parts){const n=p.nodes,s=stateBefore[p.id]||{};
        const researched=globalThis.CircuitDevices?.get(p.type);if(researched){if(researched.physicalInitial&&!p.physical)p.physical=researched.physicalInitial(p);const first=branches.length;researched.stamp({p,n,s,dt,time,voltage,reachable,stamp,resistor,diode,read,devicePowered,nextStates,driveStates,matrix,index,N,parts,drives:researched.controller?unoCircuitDrives(p):null,controller:researched.controller?controllerRuntimeState(p):null,scratch:deviceScratch[p.id]||(deviceScratch[p.id]={})});for(let j=first;j<branches.length;j++){const b=branches[j];if(b.driver&&(b.bit===0||b.bit===1))driveStates.push({part:p.id,node:b.a,pin:b.pin||Object.keys(n).find(pin=>n[pin]===b.a),bit:b.bit});}}else if(p.type==='supply'||p.type==='generator'||p.type==='logicinput'){
          if(p.type==='supply'&&p.enabled===false)continue;if(p.type!=='supply'&&policy&&!policy.allowsSignal(n[p.type==='logicinput'?'GND':'-']))continue;
          const plus=p.type==='logicinput'?'OUT':'+',minus=p.type==='logicinput'?'GND':'-',v=p.type==='supply'?Number(p.value):p.type==='logicinput'?(p.value?Number(p.highV||5):0):((time*Math.max(.001,Number(p.value)))%1<(p.duty??.5)?Number(p.amplitude||5):0);
          stamp(n[plus],n[minus],10,v,{part:p.id,source:true,target:v});
        }else if(p.type==='resistor')resistor(p,'1','2',Number(p.value)||1);
        else if(p.type==='trimmer'){const w=Math.min(.999,Math.max(.001,p.position??.5));resistor(p,'1','2',(p.value||10000)*w);resistor(p,'2','3',(p.value||10000)*(1-w));}
        else if(['ceramic','electrolytic'].includes(p.type)){
          const capacitance=Math.max(1e-12,Number(p.value)*1e-6);if(dt>0)stamp(n['+'],n['-'],capacitance/dt,s.vc||0,{part:p.id,capacitor:true});
        }else if(p.type==='diode')diode(p,'1','2',.7,2);
        else if(p.type==='led')diode(p,'A','K',p.forwardV||2,10);
        else if(p.type==='rgb')for(const [pin,vf]of[['R',2],['G',2.2],['B',3]])diode(p,p.commonAnode?'COM':pin,p.commonAnode?pin:'COM',vf,10,pin);
        else if(p.type==='seven'){resistor(p,'3','8',.05);for(const [pin,label]of[[7,'a'],[6,'b'],[4,'c'],[2,'d'],[1,'e'],[9,'f'],[10,'g'],[5,'dp']])diode(p,p.commonAnode?'3':String(pin),p.commonAnode?String(pin):'3',2,10,label);}
        else if(['matrix','rgbmatrix'].includes(p.type)){const rows=[9,14,8,12,1,7,2,5],cols=[13,3,4,10,6,11,15,16];for(let r=0;r<8;r++)for(let c=0;c<8;c++)diode(p,String(rows[r]),String(cols[c]),2,20,r+','+c);}
        else if(p.type==='module')for(let j=1;j<=8;j++)diode(p,String(j),String(17-j),2,10,String(j));
        else if(p.type==='dip'){for(let j=1;j<=4;j++)if(p.value&(1<<(j-1)))resistor(p,String(j),String(9-j),.1);}
        else if(p.type==='push'||p.type==='tact'){resistor(p,'1','3',.05);resistor(p,'2','4',.05);if(p.value)resistor(p,'1','2',.1);}
        else if(p.type==='slide')resistor(p,'2',p.value?'3':'1',.1);
        else if(p.type==='onoff'){if(p.value)resistor(p,'1','2',.1);}
        else if(p.type==='buzzer')resistor(p,'1','2',100);
        else if(p.type==='transistor'){
          diode(p,'B','E',.7,100,'BE');const be=voltage(n.B)-voltage(n.E),on=be>.65;stamp(n.C,n.E,on?.2:1e-12,on?.15:0,{part:p.id,channel:'CE'});
        }else if(p.type==='crystal'){if(dt>0)stamp(n['1'],n['2'],20e-12/dt,s.vc||0,{part:p.id,capacitor:true});}
        else if(p.type==='oscillator'){
          const vcc=voltage(n['4'])-voltage(n['2']);if(devicePowered(n['4'],n['2'])&&reachable.has(n['4'])&&reachable.has(n['2'])&&vcc>=2)stamp(n['3'],n['2'],.02,(time*Math.max(.001,p.value||1))%1<.5?vcc:0,{part:p.id,driver:true,bit:(time*Math.max(.001,p.value||1))%1<.5?1:0});
        }else if(isAVRArduinoBoard(p)){
          const supply=voltage(n['5V'])-voltage(n.GND),valid=devicePowered(n['5V'],n.GND)&&reachable.has(n['5V'])&&reachable.has(n.GND)&&supply>=4.5&&supply<=5.5;
          if(valid){stamp(n['3V3'],n.GND,1/2,Math.min(3.3,supply),{part:p.id,regulator:true,pin:'3V3'});stamp(n.RESET,n['5V'],1/30000,0,{part:p.id,pullup:true});for(const [pin,drive]of Object.entries(unoCircuitDrives(p))){if(!n[pin])continue;if(drive.resistance<1000)driveStates.push({part:p.id,node:n[pin],pin,bit:drive.bit});stamp(n[pin],drive.bit?n['5V']:n.GND,1/drive.resistance,0,{part:p.id,driver:drive.resistance<1000,pullup:drive.resistance>=1000,bit:drive.bit,pin});}}
        }else if(p.type==='chip'&&p.code==='555'){

          const vcc=voltage(n['8'])-voltage(n['1']),gnd=voltage(n['1']);let q=s.q??0;
          if(devicePowered(n['8'],n['1'])&&reachable.has(n['8'])&&reachable.has(n['1'])&&vcc>=4.5){resistor(p,'8','5',5000);resistor(p,'5','1',10000);const control=reachable.has(n['5'])?voltage(n['5'])-gnd:2*vcc/3;
            if(!reachable.has(n['4'])||voltage(n['4'])-gnd<.7)q=0;else if(reachable.has(n['2'])&&voltage(n['2'])-gnd<control/2)q=1;else if(reachable.has(n['6'])&&voltage(n['6'])-gnd>control)q=0;
            stamp(n['3'],n['1'],1/25,q?vcc:0,{part:p.id,driver:true,bit:q});if(!q)resistor(p,'7','1',10);
          }nextStates[p.id]={q};
        }else if(p.type==='chip'){
          const model=LogicModels.forPart(p);if(!model)continue;const g=n[model.gnd],v=n[model.vcc],supply=voltage(v)-voltage(g),ttl=/^74(?:LS|HCT)/.test(p.code),valid=devicePowered(v,g)&&reachable.has(g)&&reachable.has(v)&&supply>=(/^74LS/.test(p.code)?4.75:ttl?4.5:/^CD/.test(p.code)?3:2)&&supply<=(/^74LS/.test(p.code)?5.25:ttl?5.5:/^CD/.test(p.code)?18:6);
          const input={};for(const pin of model.inputs)input[pin]=read(p,pin,g);pinReadings[p.id]=input;
          if(!valid)continue;const result=model.evaluate(input,s.value||{},s.prev||{},dt>0),out=result.out||result;nextStates[p.id]={value:result.next||s.value||{},prev:input};
          for(const pin of model.outputs){const bit=out[pin];driveStates.push({part:p.id,node:n[pin],pin,bit:model.open&&bit===1?'Z':bit});if(bit!==0&&bit!==1)continue;if(model.open&&bit===1)continue;stamp(n[pin],g,1/40,bit?supply:0,{part:p.id,driver:true,bit,pin});}
        }
      }
      const references=[ground],visited=new Set();const flood=start=>{const q=[start];while(q.length){const node=q.pop();if(visited.has(node))continue;visited.add(node);for(const next of adj.get(node)||[])q.push(next);}};const isolatedSources=branches.filter(b=>b.source&&b.b!==ground);if(isolatedSources.length){flood(ground);for(const source of isolatedSources){if(!visited.has(source.b)){const row=index.get(source.b);if(row!==undefined)matrix[row][row]+=1e8;references.push(source.b);flood(source.b);}}}const solved=BreadboardSimulator.linear(matrix),newReach=new Set(references),queue=[...references];while(queue.length){const node=queue.pop();for(const neighbor of adj.get(node)||[])if(!newReach.has(neighbor)){newReach.add(neighbor);queue.push(neighbor);}}
      let delta=0;for(let j=0;j<N;j++){const value=solved[j];if(Number.isFinite(value)){delta=Math.max(delta,Math.abs(value-voltage(allNodes[j])));volts[allNodes[j]]=value;}}
      const sameReach=newReach.size===reachable.size&&[...newReach].every(n=>reachable.has(n));reachable=newReach;
      final=branches.map(b=>({...b,current:b.g*(voltage(b.a)-voltage(b.b)-b.offset)+(b.controlled?b.controlled.gain*(voltage(b.controlled.plus)-voltage(b.controlled.minus)):0)}));this.lastDrivers=driveStates;
      if(delta<1e-7&&sameReach&&iteration>1){converged=true;break;}
    }
    const readings={},issues=policy?[...policy.issues]:[];const issue=(level,part,message)=>issues.push({level,part,message});
    for(const p of parts){const model=LogicModels.forPart(p),n=p.nodes,values={};for(const [pin,node]of Object.entries(n))values[pin]={node,voltage:reachable.has(node)?voltage(node):null,logic:read(p,pin),label:model?.labels?.[pin]||pin};
      const branch=final.filter(b=>b.part===p.id),current=branch.filter(b=>b.diode||p.type==='resistor'||p.type==='buzzer').reduce((max,b)=>Math.max(max,Math.abs(b.current)),0),channels=Object.fromEntries(branch.filter(b=>b.diode).map(b=>[b.channel||'main',Math.max(0,b.current)]));
      readings[p.id]={pins:values,current,channels,segments:Object.keys(channels).filter(key=>channels[key]>.0001),on:current>.0001,model:model?'logic':p.code==='555'?'timer':null};
      const researched=globalThis.CircuitDevices?.get(p.type);if(researched){readings[p.id].model=researched.reference;researched.inspect?.({p,n,s:stateBefore[p.id]||{},dt,time,voltage,reachable,devicePowered,branches:branch,reading:readings[p.id],nextStates,issue});}
      if(['supply','generator','logicinput'].includes(p.type)){const source=branch.find(b=>b.source);if(source&&Math.abs(source.current)>(Number(p.maxCurrent)||.25))issue('error',p.id,'Source current exceeds its '+(Number(p.maxCurrent)||.25)+' A rating. Check the load, supply rating or conflicting drivers.');}
      if(['led','rgb','seven','matrix','rgbmatrix','module'].includes(p.type)&&current>.025)issue('error',p.id,'LED current exceeds 25 mA. Add or increase a series resistor.');
      if(p.type==='electrolytic'&&values['+']?.voltage!==null&&values['-']?.voltage!==null&&voltage(n['+'])-voltage(n['-'])<-.3)issue('error',p.id,'Electrolytic capacitor polarity is reversed.');
      if(p.type==='chip'&&model){const supply=voltage(n[model.vcc])-voltage(n[model.gnd]),ttl=/^74(?:LS|HCT)/.test(p.code),minimum=/^74LS/.test(p.code)?4.75:ttl?4.5:/^CD/.test(p.code)?3:2,maximum=/^74LS/.test(p.code)?5.25:ttl?5.5:/^CD/.test(p.code)?18:6;if(!devicePowered(n[model.vcc],n[model.gnd])||!reachable.has(n[model.vcc])||!reachable.has(n[model.gnd])||supply<minimum||supply>maximum)issue('error',p.id,`Connect VCC pin ${model.vcc} and GND pin ${model.gnd}; this family needs ${minimum}–${maximum} V from the bench supply. Signal pins cannot replace VCC or ground.`);const float=model.inputs.filter(pin=>values[pin]?.logic==='X');if(float.length)issue('warning',p.id,'Floating or indeterminate input pins: '+float.join(', ')+'. Tie unused inputs to a defined level.');}
      if(p.type==='chip'&&!model&&p.code!=='555')issue('unsupported',p.id,'No verified electrical model for '+p.code+'. This part is available for reference and placement; verification cannot pass with it.');
      if(isAVRArduinoBoard(p)){const v=(values['5V']?.voltage??0)-(values.GND?.voltage??0);readings[p.id].model='AVR firmware';if(!devicePowered(n['5V'],n.GND)||!reachable.has(n['5V'])||!reachable.has(n.GND)||v<4.5||v>5.5)issue('error',p.id,'Connect regulated 4.5–5.5 V at its 5V header and a connected GND.');if(Math.abs(branch.find(b=>b.regulator)?.current||0)>.050)issue('error',p.id+'.3V3','The 3.3 V regulator exceeds its 50 mA output limit.');for(const b of branch.filter(b=>b.driver))if(Math.abs(b.current)>.020)issue('error',p.id+'.'+b.pin,'Uno GPIO current exceeds the 20 mA operating limit.');try{unoRuntimeFor(p);}catch(e){issue('error',p.id,e.message);}}
      if(['lcd','vga','keyboard','serial'].includes(p.type))issue('unsupported',p.id,'This device needs a firmware or protocol model. It cannot be electrically verified in this build.');
      if(p.type==='rgbmatrix')issue('unsupported',p.id,'Only a single-channel matrix preview is available. A verified RGB package and channel model are required before this circuit can pass.');
      if(p.type==='crystal')issue('warning',p.id,'A crystal is passive and needs an oscillator circuit. This educational model includes only its 20 pF load capacitance.');
      if(p.type==='chip'&&p.code==='555'&&(!devicePowered(n['8'],n['1'])||!reachable.has(n['8'])||!reachable.has(n['1'])||voltage(n['8'])-voltage(n['1'])<4.5))issue('error',p.id,'Connect timer VCC pin 8 and GND pin 1 to a valid supply.');
      if(p.type==='servo'){const s=stateBefore[p.id]||{},input=read(p,'SIG',n.GND);let start=s.start,width=s.width;if(dt>0&&input===1&&s.previous===0)start=time;if(dt>0&&input===0&&s.previous===1&&Number.isFinite(start))width=time-start;nextStates[p.id]={start,width,previous:input};const powered=devicePowered(n.VCC,n.GND)&&reachable.has(n.VCC)&&reachable.has(n.GND)&&voltage(n.VCC)-voltage(n.GND)>4;readings[p.id].angle=powered&&width?Math.max(0,Math.min(180,(width-.001)/.001*180)):null;}
      if(['ceramic','electrolytic','crystal'].includes(p.type))nextStates[p.id]={vc:voltage(n['+']||n['1'])-voltage(n['-']||n['2'])};
    }
    for(const n of allNodes){const drivers=(this.lastDrivers||[]).filter(d=>d.node===n&&LogicModels.known(d.bit));if(new Set(drivers.map(d=>d.bit)).size>1)issue('error',drivers.map(d=>d.part+'.'+d.pin).join(' / '),'Output contention: HIGH and LOW drivers share the same electrical node.');}
    if(!converged)issue('error','Circuit','The circuit did not settle. Check feedback loops or use a slower clock.');
    if(!parts.some(p=>['supply','generator','logicinput'].includes(p.type)||globalThis.CircuitDevices?.get(p.type)?.isPowerSource))issue('warning','Circuit','Add a power supply or input instrument and connect its return.');
    if(dt>0){this.states=nextStates;this.time=time;}
    this.voltages=volts;this.reachable=reachable;return this.result={readings,issues,voltages:volts,reachable,branches:final,converged,iterations,ground,power:policy||{required:false,ready:true}};
  }
  static linear(a){const n=a.length;for(let col=0;col<n;col++){let pivot=col;for(let row=col+1;row<n;row++)if(Math.abs(a[row][col])>Math.abs(a[pivot][col]))pivot=row;if(pivot!==col)[a[col],a[pivot]]=[a[pivot],a[col]];const d=a[col][col];if(Math.abs(d)<1e-15)continue;for(let row=col+1;row<n;row++){const factor=a[row][col]/d;if(Math.abs(factor)<1e-20)continue;for(let k=col;k<=n;k++)a[row][k]-=factor*a[col][k];}}const result=new Float64Array(n);for(let row=n-1;row>=0;row--){let rhs=a[row][n];for(let j=row+1;j<n;j++)rhs-=a[row][j]*result[j];result[row]=Math.abs(a[row][row])<1e-15?0:rhs/a[row][row];}return result;}
}

const root=document.getElementById('ac-circuit-workbench');
const $=s=>root.querySelector(s),$$=s=>Array.from(root.querySelectorAll(s));
const canvas=$('#cw-world'),ctx=canvas.getContext('2d'),scope=$('#cw-trace'),sc=scope.getContext('2d');
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),tau=Math.PI*2,copy=o=>JSON.parse(JSON.stringify(o));
const C={ink:'#e6dfce',dim:'#8aa6bc',line:'#536f86',orange:'#ffad66',blue:'#81b5d8',bg:'#051326',top:'#0b2239',side:'#07182b',void:'#020d1e'};
let W=600,H=486,dpr=1,worldDirty=true,sceneCommands=[],projectedParts=[],holes=[],selected='U1',activeTool='orbit',view='build',panel='properties',project='timer',power=false,paused=false,simTime=0,simSpeed=1,measure=false,raf=0,lastFrame=0,toastTimer=0,placing=null,wireStart=null;
let camera={yaw:-.31,elevation:.81,zoom:1,panX:12,panY:18,cx:0,cy:0};
let layers={xray:false,nets:false,jumpers:true,labels:true,displays:true,notes:true,scope:true,warnings:false,hidden:false};
let parts=[],wires=[],boards=[{type:'half',x:0,y:0}],notes=[],history=[],future=[],catalogMode='parts',catalogCategory='all',catalogPage=0,search='';
let chips=CHIPS.concat([{code:'CUSTOM',description:'Define a custom DIP package',pins:14,family:'Custom'}]);
const names={timer:'555 pulse generator',adder:'Binary arithmetic',servo:'Servo positioning'};
// Shared physical model. 12 scene units = one 2.54 mm breadboard pitch.
const BB=Object.freeze({pitch:12,pitchMM:2.54,unitsPerMM:12/2.54,surface:.8,tipZ:-2*12/2.54,holeSize:4.25,leadDiameter:.5*12/2.54,rows:Object.freeze([-66,-54,-42,-30,-18,18,30,42,54,66]),letters:'JIHGFEDCBA',revision:3});
const EXTERNAL_PARTS=new Set(['supply','generator','servo','lcd','vga','keyboard','serial']);
let inspectedHole=null;
function boardProfile(board){
  const type=board?.type;
  if(!type)return{external:true,cols:0,railCols:[]};
  if(type==='uno'||type==='mega')return{external:true,cols:0,railCols:[]};
  const railOnly=type==='rail'||type==='halfrail';
  const cols=railOnly?(type==='rail'?50:25):['full','fullplus'].includes(type)?63:type==='mini'?17:30;
  const hasRails=railOnly||type!=='mini';
  const railCount=railOnly?cols:cols===63?50:25;
  const railCols=hasRails?Array.from({length:railCount},(_,i)=>railOnly?i:(cols===63?2:.5)+Math.floor(i/5)*6+i%5):[];
  return{cols,railOnly,hasRails,railCols,halfX:(cols-1)*BB.pitch/2+18,halfY:railOnly?20:type==='mini'?83:129};
}
function boardHoleData(board,index=0){
  const profile=boardProfile(board);if(profile.external)return[];
  const result=[],origin=-(profile.cols-1)*BB.pitch/2;
  if(!profile.railOnly)for(let col=0;col<profile.cols;col++)for(let row=0;row<10;row++){
    const label=BB.letters[row]+(col+1),side=row<5?'F-J':'A-E';
    result.push({board:index,x:board.x+origin+col*BB.pitch,y:board.y+BB.rows[row],z:BB.surface,col:col+1,row:BB.letters[row],label,id:`${index}:${label}`,group:`${index}:terminal:${col+1}:${side}`,kind:'terminal',side});
  }
  if(profile.hasRails){const rails=profile.railOnly?[['R+',-6],['R-',6]]:[['UP+',-114],['UP-',-102],['LOW+',102],['LOW-',114]];
    for(const [rail,y] of rails)for(let i=0;i<profile.railCols.length;i++){
      const segment=board.railMode==='split'?(i<Math.ceil(profile.railCols.length/2)?'L':'R'):'all';
      const label=rail+' '+(i+1);result.push({board:index,x:board.x+origin+profile.railCols[i]*BB.pitch,y:board.y+y,z:BB.surface,col:i+1,row:rail,label,id:`${index}:${rail}:${i+1}`,group:`${index}:rail:${rail}:${segment}`,kind:'rail',rail,segment});
    }
  }
  return result;
}
function allBoardHoles(){return boards.flatMap((b,i)=>boardHoleData(b,i));}
const holeKey=(x,y)=>Math.round(x*10000)+','+Math.round(y*10000);
function footprint(p){
  const P=BB.pitch,pins=[];const add=(label,x,y,root=[x,y,8])=>pins.push({label:String(label),x,y,root});
  const dip=(count,span,bodyWidth=span-8,rootZ=11)=>{for(let i=0;i<count/2;i++){const x=(i-(count/2-1)/2)*P;add(i+1,x,span/2,[x,bodyWidth/2,rootZ]);add(count-i,x,-span/2,[x,-bodyWidth/2,rootZ]);}};
  if(EXTERNAL_PARTS.has(p.type)||p.type==='label')return[];
  if(p.type==='chip')dip(p.pins||14,(p.pitch===.6?6:3)*P,p.pitch===.6?62:29,12);
  else if(p.type==='dip')dip(8,3*P,25,12);
  else if(p.type==='nano')dip(30,6*P,6*P,7);
  else if(p.type==='seven')dip(10,6*P,6*P,7);
  else if(p.type==='matrix'||p.type==='rgbmatrix')dip(16,6*P,6*P,7);
  else if(p.type==='module')dip(16,3*P,25,7);
  else if(p.type==='resistor'||p.type==='diode'){
    const half=(p.type==='resistor'?(p.leadSpanPitches||5):4)*P/2,body=p.type==='resistor'?14:9;
    add('1',-half,0,[-body,0,14]);add('2',half,0,[body,0,14]);
  }else if(p.type==='led'||p.type==='ceramic'||p.type==='electrolytic'){
    add(p.type==='led'?'A':'+',-P/2,0,[-4.5,0,p.type==='led'?13:9]);add(p.type==='led'?'K':'-',P/2,0,[4.5,0,p.type==='led'?13:9]);
  }else if(p.type==='rgb'){for(let i=0;i<4;i++)add(['R','COM','G','B'][i],(i-1.5)*P,0,[(i-1.5)*5.5,0,13]);}
  else if(p.type==='transistor'){for(let i=0;i<3;i++)add(['E','B','C'][i],(i-1)*P,0,[(i-1)*5,0,9]);}
  else if(p.type==='trimmer'){for(let i=0;i<3;i++)add(i+1,(i-1)*P,P,[(i-1)*8,7,6]);}
  else if(p.type==='push'||p.type==='tact'){for(const x of[-P,P])for(const y of[-1.5*P,1.5*P])add(pins.length+1,x,y,[x,y<0?-12:12,6]);}
  else if(p.type==='slide'||p.type==='onoff'){for(let i=0;i<3;i++)add(i+1,(i-1)*P,1.5*P,[(i-1)*9,11,7]);}
  else if(p.type==='oscillator'){for(const x of[-3*P,3*P])for(const y of[-1.5*P,1.5*P])add(pins.length+1,x,y,[x,y,4]);}
  else if(p.type==='crystal'||p.type==='buzzer'){add('1',-P,0,[-7,0,8]);add('2',P,0,[7,0,8]);}
  return pins;
}
function worldContacts(p){return footprint(p).map(pin=>({...pin,point:local(p,pin.x,pin.y,BB.tipZ)}));}
function occupiedHoles(excluding=null,scene=parts){const result=new Set();for(const p of scene){if(p===excluding||p.id===excluding?.id)continue;for(const pin of worldContacts(p))result.add(holeKey(pin.point[0],pin.point[1]));}return result;}
function findPlacement(p,x=p.x,y=p.y,options={}){
  const pins=footprint(p);if(!pins.length)return{x,y,r:p.r||0,board:null};
  const angle=((p.r||0)%360+360)%360;if(angle%90)return null;
  const transformed=pins.map(pin=>{const a=local({...p,x:0,y:0},pin.x,pin.y,0);return{...pin,x:a[0],y:a[1]};});
  const occupied=options.ignoreOccupied?new Set():occupiedHoles(p,options.scene||parts);
  let best=null;
  for(let bi=0;bi<boards.length;bi++){
    const entries=boardHoleData(boards[bi],bi).filter(h=>h.kind==='terminal'||options.allowRails);
    const lookup=new Map(entries.map(h=>[holeKey(h.x,h.y),h]));
    for(const first of entries){
      const ax=first.x-transformed[0].x,ay=first.y-transformed[0].y,dist=(ax-x)**2+(ay-y)**2;
      if(best&&dist>=best.dist-1e-8)continue;
      if(Number.isFinite(options.maxShift)&&dist>options.maxShift**2)continue;
      const groups=new Set(),used=new Set();let valid=true;
      for(const pin of transformed){const key=holeKey(ax+pin.x,ay+pin.y),h=lookup.get(key);if(!h||used.has(key)||occupied.has(key)||groups.has(h.group)){valid=false;break;}used.add(key);groups.add(h.group);}
      if(valid&&!options.ignoreOccupied&&physicalBodyCollision({...p,x:ax,y:ay,r:angle},options.scene||parts))valid=false;
      if(valid)best={x:ax,y:ay,r:angle,board:bi,dist};
    }
  }
  return best;
}
function nearestBoardHole(point){let best=null;for(const h of allBoardHoles()){const d=(h.x-point[0])**2+(h.y-point[1])**2;if(!best||d<best.d)best={...h,d};}return best;}
function externalPorts(p){
  if(p.type==='supply'||p.type==='generator')return[{label:'+',point:local(p,-20,15,33)},{label:'-',point:local(p,-7,15,33)}];
  if(p.type==='servo')return['GND','VCC','SIG'].map((label,i)=>({label,point:local(p,-19,-6+i*6,9)}));
  return[];
}
function wireEndpoint(wire,side){const ref=wire[side+'Port'];if(ref){const part=parts.find(p=>p.id===ref.part);const port=part&&externalPorts(part).find(p=>p.label===ref.pin);if(port)return port.point;}return wire[side];}
function normalizeSceneFit(migrateWires=false){
  const fitted=[];
  for(const p of parts){p.r=((Math.round((p.r||0)/90)*90)%360+360)%360;if(footprint(p).length){let f=findPlacement(p,p.x,p.y,{scene:fitted});if(!f){p.r=0;f=findPlacement(p,p.x,p.y,{scene:fitted});}if(f){p.x=f.x;p.y=f.y;p.board=f.board;p.fit=true;}else p.fit=false;}else{p.fit=null;if(p.type==='servo'){p.x=Math.max(p.x,boardProfile(boards[0]).halfX+65);p.y=Math.max(p.y,45);}}fitted.push(p);}
  if(migrateWires)for(const wire of wires)for(const side of['a','b']){const point=wire[side];if(!Array.isArray(point))continue;const h=nearestBoardHole(point);if(h&&h.d<60**2)wire[side]=[h.x,h.y,BB.tipZ];}
  inspectedHole=null;
}
function fitAudit(scene=parts){const all=allBoardHoles(),lookup=new Map(all.map(h=>[holeKey(h.x,h.y),h])),errors=[];let contacts=0;for(const p of scene)for(const pin of worldContacts(p)){contacts++;const h=lookup.get(holeKey(pin.point[0],pin.point[1]));if(!h)errors.push(p.id+':'+pin.label+' misses a hole');if(pin.point[2]>=BB.surface)errors.push(p.id+':'+pin.label+' floats above the board');}return{contacts,errors,leadDiameterMM:BB.leadDiameter/BB.unitsPerMM,holeWidthMM:BB.holeSize/BB.unitsPerMM};}
function electricalGroups(){
  const pads=allBoardHoles(),at=new Map(pads.map(h=>[holeKey(h.x,h.y),h])),parent=new Map();
  const find=x=>{if(!parent.has(x))parent.set(x,x);let r=x;while(parent.get(r)!==r)r=parent.get(r);while(parent.get(x)!==x){const n=parent.get(x);parent.set(x,r);x=n;}return r;};
  for(const h of pads)find(h.group);
  for(const w of wires){const a=wireEndpoint(w,'a'),b=wireEndpoint(w,'b');if(!a||!b)continue;const ah=at.get(holeKey(a[0],a[1])),bh=at.get(holeKey(b[0],b[1]));if(ah&&bh){const ar=find(ah.group),br=find(bh.group);parent.set(ar,br);}}
  return{pads,find,at};
}
function connectedHoles(hole,throughWires=true){if(!hole)return[];const graph=electricalGroups();return graph.pads.filter(h=>throughWires?graph.find(h.group)===graph.find(hole.group):h.group===hole.group);}
function inspectHoleAt(x,y){let best=null;for(const h of allBoardHoles()){const q=projection([h.x,h.y,BB.surface]);const d=Math.hypot(q.x-x,q.y-y);if(!best||d<best.d)best={h,d};}if(best&&best.d<18){inspectedHole=best.h;panel='nets';renderInspector();drawWorld();return true;}return false;}
function drawComponentLeads(p){
  for(const pin of footprint(p)){const top=pin.root;const kneeZ=Math.max(3,top[2]*.55),end=local(p,pin.x,pin.y,BB.tipZ),screen=projection(end);const width=Math.max(.1,Math.min(BB.leadDiameter*screen.k,BB.holeSize*screen.k*.6));
    localLine(p,[top,[pin.x,pin.y,kneeZ],[pin.x,pin.y,layers.xray?BB.tipZ:BB.surface]],C.ink,width);
    // The exposed collar stops at the surface; the narrower tip continues inside.
    circle3(...local(p,pin.x,pin.y,BB.surface+.1),BB.leadDiameter*.52,C.ink,.6);
  }
}
function drawBoard(board,index){
  const profile=boardProfile(board),p={x:board.x,y:board.y,r:0};
  if(profile.external){controller(p,board.type);flush();return;}
  box(board.x,board.y,-8.5*BB.unitsPerMM,profile.halfX*2,profile.halfY*2,8.5*BB.unitsPerMM,C.top,C.ink);flush();
  const pads=boardHoleData(board,index);holes.push(...pads);
  if(!profile.railOnly){for(const y of[-9,9])line([[board.x-profile.halfX+9,board.y+y,.5],[board.x+profile.halfX-9,board.y+y,.5]],C.line,.7);}
  for(const rail of new Set(pads.filter(h=>h.kind==='rail').map(h=>h.rail))){const groups=new Map();for(const h of pads.filter(h=>h.rail===rail)){if(!groups.has(h.group))groups.set(h.group,[]);groups.get(h.group).push(h);}for(const group of groups.values()){const y=group[0].y+(rail.includes('+')?-6:6);line([[group[0].x-5,y,.7],[group.at(-1).x+5,y,.7]],rail.includes('+')?'#a5856d':'#547f9e',1);}}
  flush();
  for(const h of pads){const s=BB.holeSize/2,pts=[[h.x-s,h.y-s,BB.surface],[h.x+s,h.y-s,BB.surface],[h.x+s,h.y+s,BB.surface],[h.x-s,h.y+s,BB.surface]].map(projection);ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=C.void;ctx.fill();ctx.strokeStyle='#6f8ba0';ctx.lineWidth=.55;ctx.stroke();}
  if(layers.labels&&!profile.railOnly&&camera.zoom>.68){const origin=-(profile.cols-1)*BB.pitch/2;for(let i=0;i<profile.cols;i+=5){const x=board.x+origin+i*BB.pitch;text3(String(i+1),[x,board.y-82,1],C.dim,10);text3(String(i+1),[x,board.y+82,1],C.dim,10);}for(let row=0;row<10;row++)text3(BB.letters[row],[board.x-profile.halfX+9,board.y+BB.rows[row],1],C.dim,10);}
  if(layers.labels)for(const rail of new Set(pads.filter(h=>h.kind==='rail').map(h=>h.rail))){const pad=pads.find(h=>h.rail===rail);text3(rail.includes('+')?'+':'−',[board.x-profile.halfX+8,pad.y,1],rail.includes('+')?C.orange:C.blue,12);}
  if(layers.xray){const groups=new Map();for(const h of pads){if(!groups.has(h.group))groups.set(h.group,[]);groups.get(h.group).push(h);}for(const g of groups.values()){line(g.map(h=>[h.x,h.y,1]),'#82a9c4',2,.65);}}
  flush();
  if(layers.nets&&inspectedHole){const highlighted=connectedHoles(inspectedHole,true).filter(h=>h.board===index);for(const h of highlighted)circle3(h.x,h.y,1.2,3.7,C.orange,1.4);flush();}
}
function rebuildPresetWires(){
  if(!boards.length)return;const pads=allBoardHoles(),lookup=new Map(pads.map(h=>[holeKey(h.x,h.y),h])),reserved=occupiedHoles(null,parts),used=new Set();
  const freeInGroup=h=>{if(!h)return null;const free=pads.filter(q=>q.group===h.group&&!reserved.has(holeKey(q.x,q.y))&&!used.has(q.id));const q=free[0]||pads.find(q=>q.group===h.group&&!reserved.has(holeKey(q.x,q.y)));if(q)used.add(q.id);return q&&[q.x,q.y,BB.tipZ];};
  const terminal=(id,label)=>{const p=parts.find(p=>p.id===id),pin=p&&worldContacts(p).find(q=>q.label===String(label));const h=pin&&lookup.get(holeKey(pin.point[0],pin.point[1]));return freeInGroup(h);};
  const rail=name=>freeInGroup(pads.find(h=>h.rail===name));
  const join=(a,b,high=false)=>{if(a&&b)wires.push({a,b,high,lift:22});};
  wires=[];const source=parts.find(p=>p.type==='supply');if(source){for(const [pin,name,high] of [['+','UP+',true],['-','UP-',false]]){const port=externalPorts(source).find(p=>p.label===pin),b=rail(name);if(port&&b)wires.push({a:port.point,aPort:{part:source.id,pin},b,high,lift:24});}}
  if(project==='timer'){
    join(rail('UP+'),terminal('U1',8),true);join(rail('UP+'),terminal('U1',4),true);join(rail('UP-'),terminal('U1',1));
    join(rail('UP+'),terminal('R1',1),true);join(terminal('R1',2),terminal('U1',7),true);join(terminal('U1',7),terminal('R2',1),true);
    join(terminal('R2',2),terminal('C1','+'));join(terminal('C1','+'),terminal('U1',2));join(terminal('U1',2),terminal('U1',6));join(terminal('C1','-'),rail('UP-'));
    join(terminal('U1',3),terminal('R3',1),true);join(terminal('R3',2),terminal('D1','A'),true);join(terminal('D1','K'),rail('UP-'));
  }else if(project==='adder'){
    join(rail('UP+'),terminal('U1',16),true);join(rail('UP-'),terminal('U1',8));join(rail('UP+'),terminal('U2',16),true);join(rail('UP-'),terminal('U2',8));join(terminal('SW1',1),terminal('U1',1),true);join(terminal('SW2',1),terminal('U1',2),true);join(terminal('U1',4),terminal('U2',1),true);join(terminal('U2',9),terminal('DS1',1),true);
  }else{
    join(rail('UP+'),terminal('MCU1',1),true);join(rail('UP-'),terminal('MCU1',2));const servo=parts.find(p=>p.type==='servo');if(servo)for(const [label,destination] of [['VCC',rail('UP+')],['GND',rail('UP-')],['SIG',terminal('MCU1',3)]]){const port=externalPorts(servo).find(p=>p.label===label);if(port&&destination)wires.push({a:port.point,aPort:{part:servo.id,pin:label},b:destination,lift:24,high:label!=='GND'});}
  }
}

// Body envelopes match the rendered packages. Legs are checked separately.
function physicalBody(p){let w=0,d=0,z=0,top=0,radius=0;const type=p.type;
  if(type==='chip'){w=((p.pins||14)/2-1)*12+({8:10,14:18,16:8,20:12,24:18,28:14,40:15}[p.pins]||12);d=p.pitch===.6?62:29;z=8;top=22;}
  else if(type==='resistor'){w=28;d=11;z=8.5;top=19.5;}else if(type==='diode'){w=18;d=7;z=10.5;top=17.5;}
  else if(type==='led'||type==='rgb'){radius=5*BB.unitsPerMM/2;z=13;top=37;}else if(type==='electrolytic'){radius=12;z=9;top=45;}
  else if(type==='ceramic'){w=22;d=6;z=9;top=27;}else if(type==='trimmer'){w=22;d=22;z=4;top=19;}
  else if(type==='dip'){w=48;d=25;z=4;top=20;}else if(type==='push'||type==='tact'){w=28;d=28;z=4;top=23;}
  else if(type==='slide'||type==='onoff'){w=32;d=24;z=4;top=24;}else if(type==='seven'){w=64;d=90;z=7;top=26;}
  else if(type==='matrix'||type==='rgbmatrix'){w=100;d=96;z=7;top=21;}else if(type==='module'){w=102;d=28;z=7;top=21;}
  else if(type==='transistor'){radius=10.5;z=9;top=30;}else if(type==='buzzer'){radius=16;z=8;top=26;}
  else if(type==='crystal'){w=50;d=20;z=8;top=26;}else if(type==='oscillator'){w=92;d=56;z=4;top=22;}
  else if(type==='nano'){w=45*BB.unitsPerMM;d=18*BB.unitsPerMM;z=7;top=23;}else if(type==='probe'){w=30;d=20;z=12;top=28;}
  else return null;
  if(!radius&&Math.abs((p.r||0)%180)===90)[w,d]=[d,w];return{x:p.x,y:p.y,w,d,z,top,radius};
}
function bodyEnvelopesOverlap(a,b){if(!a||!b||a.top<=b.z+.01||b.top<=a.z+.01)return false;
  if(a.radius&&b.radius)return Math.hypot(a.x-b.x,a.y-b.y)<a.radius+b.radius-.1;
  if(a.radius||b.radius){const circle=a.radius?a:b,box=a.radius?b:a,dx=Math.max(0,Math.abs(circle.x-box.x)-box.w/2),dy=Math.max(0,Math.abs(circle.y-box.y)-box.d/2);return dx*dx+dy*dy<(circle.radius-.1)**2;}
  return Math.abs(a.x-b.x)<(a.w+b.w)/2-.1&&Math.abs(a.y-b.y)<(a.d+b.d)/2-.1;
}
function physicalBodyCollision(p,scene=parts){const body=physicalBody(p);return scene.some(q=>q!==p&&q.id!==p.id&&bodyEnvelopesOverlap(body,physicalBody(q)));}

let defaultPart=(type,x=0,y=0)=>{let p={type,x,y,r:0,value:330};if(type==='chip')Object.assign(p,{code:'555',pins:8,value:5});if(type==='resistor')p.value=10000;if(type==='electrolytic'||type==='ceramic')p.value=10;if(type==='servo')p.value=90;if(type==='supply')p.value=5;if(type==='generator'||type==='oscillator')p.value=1;if(type==='dip'||['push','tact','onoff','slide','logicinput'].includes(type))p.value=0;if(type==='seven')p.value=3;if(type==='lcd')p.text='HELLO, CIRCUIT';return p;};
function loadExample(which,record=true){
  if(record)checkpoint('Open '+names[which]);project=which;boards=[{type:'half',x:0,y:0}];notes=[];wires=[];
  if(which==='timer'){
    parts=[{...defaultPart('chip',-35,0),id:'U1',code:'555',pins:8},{...defaultPart('resistor',-115,-42),id:'R1',value:10000},{...defaultPart('resistor',-110,42),id:'R2',value:68000},{...defaultPart('resistor',118,55),id:'R3',value:330},{...defaultPart('electrolytic',30,48),id:'C1',value:10},{...defaultPart('led',108,-30),id:'D1',value:2},{...defaultPart('supply',-255,-97),id:'PS1',value:5}];
    wires=[{a:[-255,-85,5],b:[-180,-112,1],high:true,lift:20},{a:[-245,-85,5],b:[-180,112,1],high:false,lift:20},{a:[-144,-112,1],b:[-144,-42,1],high:true,lift:15},{a:[-84,-42,1],b:[-48,-28,1],high:true,lift:22},{a:[-144,112,1],b:[-144,42,1],high:false,lift:14},{a:[-84,42,1],b:[-36,28,1],high:false,lift:25},{a:[-12,28,1],b:[24,52,1],high:false,lift:21},{a:[-12,-28,1],b:[108,-42,1],high:true,lift:27},{a:[120,-30,1],b:[144,55,1],high:true,lift:22},{a:[156,55,1],b:[156,112,1],high:false,lift:16}];
  }else if(which==='adder'){
    parts=[{...defaultPart('chip',-48,0),id:'U1',code:'74HC283',pins:16},{...defaultPart('chip',70,0),id:'U2',code:'74LS47',pins:16},{...defaultPart('dip',-122,-47),id:'SW1',value:2},{...defaultPart('dip',-122,45),id:'SW2',value:1},{...defaultPart('seven',133,20),id:'DS1'},{...defaultPart('supply',-255,-97),id:'PS1',value:5}];
    wires=[{a:[-255,-85,5],b:[-180,-112,1],high:true,lift:20},{a:[-245,-85,5],b:[-180,112,1],high:false,lift:20},{a:[-108,-40,1],b:[-72,-25,1],high:true,lift:22},{a:[-108,42,1],b:[-60,25,1],high:true,lift:20},{a:[0,-25,1],b:[48,-25,1],high:true,lift:22},{a:[84,25,1],b:[132,20,1],high:true,lift:20}];
  }else{
    parts=[{...defaultPart('nano',-72,0),id:'MCU1'},{...defaultPart('servo',90,10),id:'M1',value:90},{...defaultPart('trimmer',-65,-64),id:'RV1',value:10000},{...defaultPart('supply',-255,-97),id:'PS1',value:5}];
    wires=[{a:[-255,-85,5],b:[-180,-112,1],high:true,lift:20},{a:[-245,-85,5],b:[-180,112,1],high:false,lift:20},{a:[-60,28,1],b:[90,12,1],high:true,lift:35},{a:[96,-112,1],b:[96,12,1],high:true,lift:24},{a:[84,112,1],b:[84,12,1],high:false,lift:20}];
  }
  normalizeSceneFit(false);rebuildPresetWires();selected=parts[0].id;power=false;paused=false;simTime=0;camera={yaw:-.31,elevation:.81,zoom:1,panX:12,panY:18,cx:0,cy:0};closeOverlay();renderAll();
}
function snapshot(){return{geometryRevision:BB.revision,parts:copy(parts),wires:copy(wires),boards:copy(boards),notes:copy(notes),project,selected};}
function restore(s){parts=copy(s.parts);wires=copy(s.wires);boards=copy(s.boards);notes=copy(s.notes||[]);project=s.project;selected=s.selected;normalizeSceneFit(s.geometryRevision!==BB.revision);renderAll();}
function checkpoint(label){history.push({label,state:snapshot()});if(history.length>40)history.shift();future=[];updateUndo();}
function updateUndo(){$('#cw-undo').disabled=!history.length;$('#cw-redo').disabled=!future.length;}
function undo(){if(!history.length)return;const h=history.pop();future.push({label:h.label,state:snapshot()});restore(h.state);save();toast('Undid '+h.label.toLowerCase());}
function redo(){if(!future.length)return;const h=future.pop();history.push({label:h.label,state:snapshot()});restore(h.state);save();}
function selectedPart(){return parts.find(p=>p.id===selected);}
function fmtR(v){return v>=1000000?(v/1000000)+' MΩ':v>=1000?(v/1000)+' kΩ':v+' Ω';}
function timing(){const r1=parts.find(p=>p.id==='R1')?.value||10000,r2=parts.find(p=>p.id==='R2')?.value||68000,c=(parts.find(p=>p.id==='C1')?.value||10)/1e6;return{f:1/(.693*(r1+2*r2)*c),duty:(r1+r2)/(r1+2*r2),r1,r2,c};}
function outputHigh(){if(!power)return false;if(project==='timer'){const t=timing();return(simTime*t.f)%1<t.duty;}return true;}
function toast(message){const el=$('#cw-toast');el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2800);}
function save(){try{const data={geometryRevision:BB.revision,camera,parts:parts.slice(0,50),wires:wires.slice(0,80),boards:boards.slice(0,8),notes:notes.slice(0,10),layers};const result=circuitStore?.setWidgetState?.({modelContent:{design:'Blueprint circuit workbench',project,view,selected,activeTool,componentCount:parts.length},privateContent:data});result?.catch?.(()=>{});}catch{}}
function hydrate(s){if(!s||typeof s!=='object')return;const m=s.modelContent,p=s.privateContent;if(m&&names[m.project])project=m.project;if(m&&['build','schematic'].includes(m.view))view=m.view;if(p&&Array.isArray(p.parts)&&p.parts.length&&p.parts.every(x=>typeof x.id==='string'&&typeof x.type==='string'&&Number.isFinite(x.x)&&Number.isFinite(x.y))){parts=p.parts.slice(0,50);wires=Array.isArray(p.wires)?p.wires.slice(0,80):wires;boards=Array.isArray(p.boards)?p.boards.slice(0,8):boards;notes=Array.isArray(p.notes)?p.notes.slice(0,10):[];if(p.camera&&['yaw','elevation','zoom','panX','panY','cx','cy'].every(k=>Number.isFinite(p.camera[k])))camera={...p.camera,zoom:clamp(p.camera.zoom,.02,4)};if(p.layers)for(const k of Object.keys(layers))if(typeof p.layers[k]==='boolean')layers[k]=p.layers[k];}normalizeSceneFit(p?.geometryRevision!==BB.revision);if(m&&parts.some(x=>x.id===m.selected))selected=m.selected;}
function iconize(){for(const node of root.querySelectorAll('i[data-lucide]')){const name=node.getAttribute('data-lucide');if(!/^[a-z0-9-]+$/.test(name))continue;const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','lucide');svg.setAttribute('width','16');svg.setAttribute('height','16');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href','/labs/circuit/icons.svg#'+name);svg.appendChild(use);node.replaceWith(svg);}}

// 3D scene: a perspective camera, depth-sorted solid surfaces and fine edge lines.
function projection(p){const x=p[0]-camera.cx,y=p[1]-camera.cy,z=p[2]||0,c=Math.cos(camera.yaw),s=Math.sin(camera.yaw),u=c*x-s*y,v=s*x+c*y,se=Math.sin(camera.elevation),ce=Math.cos(camera.elevation),depth=ce*v+se*z;const base=Math.min(W/600,H/430)*camera.zoom,k=base*900/(900-depth);return{x:W/2+camera.panX+u*k,y:H/2+camera.panY+(se*v-ce*z)*k,depth,k};}
function screenWorld(x,y){const sx=x-W/2-camera.panX,sy=y-H/2-camera.panY,se=Math.sin(camera.elevation),ce=Math.cos(camera.elevation),base=Math.min(W/600,H/430)*camera.zoom;const v=sy*900/(se*base*900+sy*ce),u=sx*(900-ce*v)/(base*900),c=Math.cos(camera.yaw),s=Math.sin(camera.yaw);return{x:camera.cx+c*u+s*v,y:camera.cy-s*u+c*v};}
function face(points,fill=C.top,stroke=C.ink,width=1,alpha=1){sceneCommands.push({kind:'face',points,fill,stroke,width,alpha,depth:points.reduce((n,p)=>n+projection(p).depth,0)/points.length});}
function line(points,color=C.ink,width=1,alpha=1,dash=[]){sceneCommands.push({kind:'line',points,stroke:color,width,alpha,dash,depth:points.reduce((n,p)=>n+projection(p).depth,0)/points.length+.2});}
function text3(text,point,color=C.dim,size=11,align='center'){sceneCommands.push({kind:'text',text,point,color,size,align,depth:projection(point).depth+2});}
function box(x,y,z,w,d,h,fill=C.top,stroke=C.ink){const a=[x-w/2,y-d/2,z],b=[x+w/2,y-d/2,z],c=[x+w/2,y+d/2,z],e=[x-w/2,y+d/2,z],A=[a[0],a[1],z+h],B=[b[0],b[1],z+h],D=[c[0],c[1],z+h],E=[e[0],e[1],z+h];face([a,b,B,A],C.side,stroke,.9);face([b,c,D,B],C.side,stroke,.9);face([c,e,E,D],fill,stroke,.9);face([e,a,A,E],fill,stroke,.9);face([A,B,D,E],fill,stroke,1);}
function cylinder(x,y,z,r,h,fill=C.top,stroke=C.ink,n=20){const lower=[],upper=[];for(let i=0;i<n;i++){const a=tau*i/n;lower.push([x+r*Math.cos(a),y+r*Math.sin(a),z]);upper.push([x+r*Math.cos(a),y+r*Math.sin(a),z+h]);}for(let i=0;i<n;i++)face([lower[i],lower[(i+1)%n],upper[(i+1)%n],upper[i]],fill,stroke,.45);face(upper,fill,stroke,1);}
function circle3(x,y,z,r,color=C.ink,width=.8){line(Array.from({length:33},(_,i)=>[x+r*Math.cos(i*tau/32),y+r*Math.sin(i*tau/32),z]),color,width);}
function local(p,x,y,z=0){const r=(p.r||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return[p.x+c*x-s*y,p.y+s*x+c*y,z];}
function localLine(p,pts,color=C.ink,width=1){line(pts.map(q=>local(p,...q)),color,width);}
function localBox(p,x,y,z,w,d,h,fill=C.top,stroke=C.ink){const angle=((p.r||0)%360+360)%360;if(angle===90)box(p.x-y,p.y+x,z,d,w,h,fill,stroke);else if(angle===180)box(p.x-x,p.y-y,z,w,d,h,fill,stroke);else if(angle===270)box(p.x+y,p.y-x,z,d,w,h,fill,stroke);else box(p.x+x,p.y+y,z,w,d,h,fill,stroke);}
function axial(p,diode=false){
  const len=diode?18:28,r=diode?3.5:5.5,n=12;
  for(let i=0;i<n;i++){const a=tau*i/n,b=tau*(i+1)/n;face([local(p,-len/2,r*Math.cos(a),14+r*Math.sin(a)),local(p,len/2,r*Math.cos(a),14+r*Math.sin(a)),local(p,len/2,r*Math.cos(b),14+r*Math.sin(b)),local(p,-len/2,r*Math.cos(b),14+r*Math.sin(b))],C.top,C.dim,.55);}
  for(const x of(diode?[5]:[-8,-3,3,10]))line(Array.from({length:17},(_,i)=>local(p,x,r*1.02*Math.cos(i*tau/16),14+r*1.02*Math.sin(i*tau/16))),diode?C.orange:C.ink,.8);
}
function dipChip(p){
  const pins=p.pins||14,per=pins/2,endAllowance={8:10,14:18,16:8,20:12,24:18,28:14,40:15}[pins]||12;
  const len=(per-1)*BB.pitch+endAllowance,bodyWidth=p.pitch===.6?62:29,col=selected===p.id?C.orange:C.ink;
  localBox(p,0,0,8,len,bodyWidth,13,C.top,col);localBox(p,0,0,21,len-4,bodyWidth-4,.8,C.side,col);
  localLine(p,[[-len/2+2,-6,22],[-len/2+6,-4,22],[-len/2+7,0,22],[-len/2+6,4,22],[-len/2+2,6,22]],C.dim,.8);
  if(projection(local(p,0,0,23)).k*len>45)text3(p.code||'IC',local(p,0,0,23),C.ink,11);
  circle3(...local(p,-len/2+9,bodyWidth/2-6,22),1.6,C.orange,.8);
}
function led(p,rgb=false){
  const q=local(p,0,0,13),radius=5*BB.unitsPerMM/2,color=componentIsOn(p)?C.orange:C.ink;
  cylinder(q[0],q[1],13,radius,12,C.top,color,16);
  for(let j=0;j<5;j++){const height=j*radius/5;circle3(q[0],q[1],25+height,Math.sqrt(radius*radius-height*height),color,.7);}
  for(let i=0;i<8;i++){const a=tau*i/8;line(Array.from({length:9},(_,j)=>{const t=j*Math.PI/16;return[q[0]+radius*Math.cos(t)*Math.cos(a),q[1]+radius*Math.cos(t)*Math.sin(a),25+radius*Math.sin(t)];}),color,.55);}
  if(componentIsOn(p)&&layers.displays){const screen=projection([q[0],q[1],27]);sceneCommands.push({kind:'glow',point:[q[0],q[1],27],radius:25*screen.k,depth:screen.depth+5});}
}
function capacitor(p,ceramic=false){
  if(ceramic){localBox(p,0,0,9,22,6,18,C.top);localLine(p,[[-7,0,26],[7,0,26]],C.dim,.65);}
  else{cylinder(p.x,p.y,9,12,36,C.top,C.ink,24);circle3(p.x,p.y,45.2,9.5,C.dim,.8);localLine(p,[[-7,0,45.5],[7,0,45.5]],C.ink,.75);localLine(p,[[0,-7,45.5],[0,7,45.5]],C.ink,.75);localLine(p,[[9,2,10],[9,2,44]],C.dim,2.2);}
}
function seven(p){const active=componentSegments(p);
  localBox(p,0,0,7,64,90,18,C.top);localBox(p,0,0,25.1,55,77,.2,C.bg);
  const segs=[[-13,-29,13,-29],[17,-25,17,-4],[17,4,17,25],[-13,29,13,29],[-17,4,-17,25],[-17,-25,-17,-4],[-13,0,13,0]];
  const sum=project==='adder'?(parts.find(q=>q.id==='SW1')?.value||0)+(parts.find(q=>q.id==='SW2')?.value||0):(p.value||3),maps=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  for(let i=0;i<7;i++){const s=segs[i];localLine(p,[[s[0],s[1],26],[s[2],s[3],26]],active.includes('abcdefg'[i])?C.orange:'#304b62',3.4);}
}
function switchPart(p){
  const dip=p.type==='dip',push=p.type==='push'||p.type==='tact';localBox(p,0,0,4,dip?48:push?28:32,dip?25:push?28:24,13);
  if(dip){for(let i=0;i<4;i++)localBox(p,-18+i*BB.pitch,(p.value&(1<<i))?-3:3,17.2,6,9,3,C.side,C.orange);}
  else if(push)cylinder(p.x,p.y,17,8,6,C.top,C.orange,16);
  else localBox(p,0,p.value?3:-3,17.2,17,8,7,C.side,C.orange);
}
function matrix(p){localBox(p,0,0,7,100,96,13);for(let x=0;x<8;x++)for(let y=0;y<8;y++)circle3(...local(p,-36+x*10.3,-36+y*10.3,20.3),2.8,power&&((x+y)%3===0)?C.orange:C.line,.7);}
function controller(p,kind='nano'){
  const nano=kind==='nano',w=nano?45*BB.unitsPerMM:kind==='mega'?175:130,d=nano?18*BB.unitsPerMM:86;
  localBox(p,0,0,7,w,d,2,'#0b2b3e');localBox(p,-w/2+13,0,9,22,20,14,C.top);localBox(p,3,0,9,nano?32:47,23,6,C.side);
  if(nano){for(const pin of footprint({...p,type:'nano'}))localBox(p,pin.x,pin.y,2,7,7,5,C.side,C.dim);}
  else for(const side of[-1,1])for(let i=0;i<14;i++)localBox(p,-w/2+20+i*BB.pitch,side*(d/2-8),9,6,7,8,C.side,C.dim);
  text3(nano?'NANO':kind.toUpperCase(),local(p,0,0,16),C.ink,11);
}
function bench(p,generator=false){localBox(p,0,0,0,67,45,31,C.top);localBox(p,-9,-3,31.1,37,17,.6,C.side);text3(generator?Number(p.value||1).toFixed(1)+' Hz':Number(p.value||5).toFixed(1)+' V',local(p,-9,-3,32),power?C.orange:C.ink,11);const knob=local(p,23,-3,31);cylinder(knob[0],knob[1],31,6,4,C.top,C.ink,16);for(const x of[-20,-7]){const q=local(p,x,15,31);cylinder(q[0],q[1],31,3,2,C.top,x===-20?C.orange:C.ink,12);}}
function servo(p){
  localBox(p,0,0,1,36,23,29,C.top);localBox(p,0,0,8,52,18,4,C.top);for(const x of[-23,23])circle3(...local(p,x,0,12.2),2.3,C.dim,.8);
  const shaft=local(p,7,0,30);cylinder(shaft[0],shaft[1],30,6,6,C.top,C.ink,16);const angle=((p.value??90)+(p.r||0))*Math.PI/180,dx=Math.cos(angle)*21,dy=Math.sin(angle)*21;
  line([[shaft[0]-dx,shaft[1]-dy,37],[shaft[0]+dx,shaft[1]+dy,37]],C.ink,5);line([[shaft[0]-dx,shaft[1]-dy,37.3],[shaft[0]+dx,shaft[1]+dy,37.3]],C.orange,1);circle3(shaft[0],shaft[1],38,3,C.orange,.8);
  for(const port of externalPorts(p))circle3(port.point[0],port.point[1],port.point[2],1.5,port.label==='VCC'?C.orange:C.ink,.8);
}
function genericPart(p){
  if(p.type==='chip')return dipChip(p);if(p.type==='resistor'||p.type==='diode')return axial(p,p.type==='diode');if(p.type==='led'||p.type==='rgb')return led(p,p.type==='rgb');if(p.type==='ceramic'||p.type==='electrolytic')return capacitor(p,p.type==='ceramic');if(['push','tact','onoff','slide','dip'].includes(p.type))return switchPart(p);if(p.type==='seven')return seven(p);if(['matrix','rgbmatrix'].includes(p.type))return matrix(p);if(p.type==='nano')return controller(p);if(p.type==='supply'||p.type==='generator')return bench(p,p.type==='generator');if(p.type==='servo')return servo(p);
  if(p.type==='trimmer'){localBox(p,0,0,4,22,22,10);cylinder(p.x,p.y,14,8,5,C.top,C.ink,16);localLine(p,[[-5,0,19.3],[5,0,19.3]],C.orange,1);}
  else if(p.type==='buzzer'){cylinder(p.x,p.y,8,16,18);circle3(p.x,p.y,26.2,7,C.dim);cylinder(p.x,p.y,26.3,3,.3,C.void,C.dim,12);}
  else if(p.type==='transistor'){cylinder(p.x,p.y,9,10.5,21);localBox(p,0,-6,9,18,3,21,C.side);}
  else if(p.type==='lcd'){localBox(p,0,0,2,110,54,4,'#0b2b3e');localBox(p,0,0,6,95,40,5);localBox(p,0,0,11.2,82,27,.2,C.bg);if(layers.displays)text3(p.text||'HELLO, CIRCUIT',local(p,0,0,11.5),C.dim,11);for(let i=0;i<16;i++)localBox(p,-90+i*BB.pitch,-35,5,5,7,4,C.side,C.dim);}
  else if(p.type==='module'){localBox(p,0,0,7,102,28,8);for(let i=0;i<8;i++){const q=local(p,-42+i*BB.pitch,0,15);cylinder(q[0],q[1],15,3,5,C.top,power?C.orange:C.dim,8);}}
  else if(p.type==='crystal'||p.type==='oscillator'){localBox(p,0,0,p.type==='crystal'?8:4,p.type==='crystal'?50:92,p.type==='crystal'?20:56,18,C.top);for(const y of[-3,3])localLine(p,[[-14,y,26.2],[14,y,26.2]],C.dim,.5);}
  else if(p.type==='keyboard'){localBox(p,0,0,3,95,43,6);for(let x=0;x<12;x++)for(let y=0;y<4;y++)localBox(p,-40+x*7,-14+y*8,9,5.5,5.5,2,C.side,C.dim);}
  else if(p.type==='vga'){localBox(p,0,0,0,30,21,3);localBox(p,0,0,3,10,10,20);localBox(p,0,-2,23,75,12,51);face([local(p,-32,4.5,30),local(p,32,4.5,30),local(p,32,4.5,67),local(p,-32,4.5,67)],C.bg,C.dim,.8);}
  else if(p.type==='serial'){localBox(p,0,0,1,37,18,11,C.top);for(let i=0;i<5;i++){const q=local(p,-12+i*6,-3,12);cylinder(q[0],q[1],12,1.2,2,C.side,C.dim,6);}for(let i=0;i<4;i++){const q=local(p,-9+i*6,3,12);cylinder(q[0],q[1],12,1.2,2,C.side,C.dim,6);}}
  else if(p.type==='label'){localBox(p,0,0,.6,65,24,.5,C.bg,C.line);text3(p.text||'NOTE',local(p,0,0,1.4),C.ink,11);}
}

function drawCommand(o){ctx.save();ctx.globalAlpha=o.alpha??1;if(o.kind==='glow'){const p=projection(o.point),g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,o.radius);g.addColorStop(0,'#ffaf78aa');g.addColorStop(1,'#ffad6600');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,o.radius,0,tau);ctx.fill();}else if(o.kind==='text'){const p=projection(o.point);ctx.font=`400 ${o.size}px ui-monospace,Consolas,monospace`;ctx.fillStyle=o.color;ctx.textAlign=o.align;ctx.textBaseline='middle';ctx.fillText(o.text,p.x,p.y);}else{const pts=o.points.map(projection);ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(o.kind==='face'){ctx.closePath();if(o.fill){ctx.fillStyle=o.fill;ctx.globalAlpha=layers.xray?.34:1;ctx.fill();ctx.globalAlpha=1;}}ctx.strokeStyle=o.stroke;ctx.lineWidth=o.width*(visual.lineWeight||1);ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash(o.dash||[]);ctx.stroke();}ctx.restore();}
function flush(){sceneCommands.sort((a,b)=>a.depth-b.depth);sceneCommands.forEach(drawCommand);sceneCommands=[];}
function drawWorld(){if(!W||!H)return;worldDirty=false;ctx.clearRect(0,0,W,H);holes=[];projectedParts=[];sceneCommands=[];
  if(view==='schematic'){drawSchematic();return;}
  // Clean work surface: no decorative floor grid.
  boards.forEach(drawBoard);
  if(layers.jumpers){for(const wire of wires){const wa=wireEndpoint(wire,'a'),wb=wireEndpoint(wire,'b');if(!wa||!wb)continue;drawSceneWire(wire,solidWirePath(wire));for(const end of[wa,wb])circle3(end[0],end[1],Math.max(BB.surface,end[2]),BB.leadDiameter*.52,C.ink,.65);}}
  for(const p of parts){genericPart(p);drawComponentLeads(p);const screen=projection([p.x,p.y,15]);projectedParts.push({id:p.id,x:screen.x,y:screen.y,depth:screen.depth,radius:Math.max(15,23*screen.k)});}
  flush();
  drawSelectedBoard();
  drawArduinoUserLEDs();
  if(layers.labels){const labelBoxes=[];for(const p of [...parts].sort((a,b)=>Number(b.id===selected)-Number(a.id===selected))){if(p.type==='supply'||p.type==='uno'||p.type==='resistor'&&p.id!==selected&&camera.zoom<.9)continue;const q=projection([p.x,p.y,55]),a=projection([p.x,p.y,35]),box={x:q.x+11,y:q.y-23,w:p.id.length*6.5+5,h:19};if(p.id!==selected&&labelBoxes.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y))continue;labelBoxes.push(box);ctx.strokeStyle=p.id===selected?C.orange:'#667f93';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(q.x+10,q.y-8);ctx.lineTo(q.x+30,q.y-8);ctx.stroke();ctx.font='400 10px ui-monospace,monospace';ctx.textAlign='left';ctx.fillStyle=p.id===selected?C.orange:C.dim;ctx.fillText(p.id,q.x+13,q.y-13);}}
  if(layers.notes)for(const n of notes){const q=projection([n.x,n.y,5]);ctx.fillStyle='#0c2239';ctx.strokeStyle=C.orange;ctx.lineWidth=.8;ctx.fillRect(q.x,q.y-25,113,25);ctx.strokeRect(q.x,q.y-25,113,25);ctx.fillStyle=C.ink;ctx.font='11px DM Sans,sans-serif';ctx.textAlign='left';ctx.fillText(n.text.slice(0,17),q.x+7,q.y-9);}
  if(wireStart){const q=projection([wireStart.x,wireStart.y,wireStart.z??2]);ctx.strokeStyle=C.orange;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(q.x,q.y,7,0,tau);ctx.stroke();}
  drawCompass();
}
function drawCompass(){const x=W-36,y=47;ctx.save();ctx.globalAlpha=.85;for(const [label,end,color] of[['X',[32,0,0],C.orange],['Y',[0,32,0],C.dim],['Z',[0,0,32],C.ink]]){const zero=projection([0,0,0]),q=projection(end),dx=(q.x-zero.x)*.6,dy=(q.y-zero.y)*.6;ctx.strokeStyle=color;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);ctx.stroke();ctx.fillStyle=color;ctx.font='10px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText(label,x+dx*1.35,y+dy*1.35+3);}ctx.restore();}
function drawSchematic(){const scale=Math.min(W/580,H/410)*camera.zoom,ox=W/2+camera.panX,oy=H/2+camera.panY;ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);ctx.lineWidth=1;ctx.lineJoin='round';ctx.strokeStyle=C.ink;ctx.fillStyle=C.bg;
  const drawLine=(pts,color=C.ink)=>{ctx.strokeStyle=color;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();};
  const label=(s,x,y,color=C.dim)=>{ctx.fillStyle=color;ctx.font='11px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText(s,x,y);};
  if(project==='timer'){
    ctx.strokeStyle=selected==='U1'?C.orange:C.ink;ctx.strokeRect(-53,-59,106,118);label('U1 / NE555',0,-81,C.orange);label('ASTABLE',0,82);for(const [y,left,right] of[[-36,'TRIG','OUT'],[0,'THR','DIS'],[36,'CTRL','RST']]){drawLine([[-73,y],[-53,y]]);drawLine([[53,y],[73,y]]);label(left,-26,y+4);label(right,25,y+4);}
    drawLine([[-180,-133],[180,-133]],power?C.orange:C.ink);label('+5 V',-195,-128,C.orange);drawLine([[-180,134],[180,134]],C.dim);label('GND',-195,138);
    drawLine([[-118,-133],[-118,-112],[-125,-106],[-111,-99],[-125,-92],[-111,-85],[-118,-79],[-118,-57]]);label('R1',-150,-102);label(fmtR(parts.find(p=>p.id==='R1')?.value||10000),-156,-86);
    drawLine([[-118,-57],[-118,-36],[-125,-30],[-111,-23],[-125,-16],[-111,-9],[-118,-3],[-118,35]]);label('R2',-150,-21);label(fmtR(parts.find(p=>p.id==='R2')?.value||68000),-158,-5);
    drawLine([[-118,35],[-118,76]]);drawLine([[-134,76],[-102,76]]);drawLine([[-134,83],[-102,83]]);drawLine([[-118,83],[-118,134]]);label('C1',-151,72);label((parts.find(p=>p.id==='C1')?.value||10)+' µF',-155,94);
    drawLine([[-118,35],[-88,35],[-88,-36],[-73,-36]]);drawLine([[-88,0],[-73,0]]);drawLine([[-118,-57],[91,-57],[91,0],[73,0]]);drawLine([[0,-59],[0,-133]]);drawLine([[0,59],[0,134]]);drawLine([[73,36],[109,36],[109,-133]]);
    drawLine([[73,-36],[155,-36],[155,-8]],power&&outputHigh()?C.orange:C.ink);drawLine([[155,36],[155,58],[148,64],[162,71],[148,78],[162,85],[155,91],[155,134]]);ctx.beginPath();ctx.moveTo(142,-8);ctx.lineTo(168,-8);ctx.lineTo(155,13);ctx.closePath();ctx.strokeStyle=power&&outputHigh()?C.orange:C.ink;ctx.stroke();drawLine([[141,15],[169,15]]);drawLine([[155,15],[155,36]]);label('D1',196,8);label('R3',190,76);label('330 Ω',194,92);label('OUT',101,-71,C.orange);
  }else{
    const layout=parts.filter(p=>p.type!=='supply');layout.forEach((p,i)=>{const x=(i%3-1)*157,y=(Math.floor(i/3)-.5)*125;ctx.strokeStyle=p.id===selected?C.orange:C.ink;ctx.strokeRect(x-47,y-29,94,58);label(p.id,x,y-42,C.orange);label(p.code||PARTS.find(q=>q.type===p.type)?.name||p.type,x,y+4,C.ink);if(i)drawLine([[x-47,y],[x-70,y],[x-70,y-74],[x-157,y-74]]);});
  }
  ctx.restore();
}
function drawScope(){const sw=scope.clientWidth,sh=142;if(!sw)return;sc.clearRect(0,0,sw,sh);sc.strokeStyle='#29475f';sc.lineWidth=.6;for(let x=42;x<sw;x+=45){sc.beginPath();sc.moveTo(x,29);sc.lineTo(x,122);sc.stroke();}for(const y of[45,74,103,122]){sc.beginPath();sc.moveTo(36,y);sc.lineTo(sw-12,y);sc.stroke();}sc.font='10px ui-monospace,monospace';sc.fillStyle=C.dim;sc.textAlign='left';sc.fillText('5 V',8,48);sc.fillText('0 V',8,106);let span=Number($('#cw-scope-span').value),t=timing();sc.strokeStyle=power?C.orange:'#7b94ab';sc.lineWidth=1.4;sc.beginPath();for(let x=36;x<sw-10;x++){const ti=simTime-span+(x-36)/(sw-46)*span;let high=power&&(project==='timer'?((ti*t.f)%1+1)%1<t.duty:true),y=high?45:103;x===36?sc.moveTo(x,y):sc.lineTo(x,y);}sc.stroke();sc.textAlign='left';for(let i=0;i<=4;i++){const x=36+i*(sw-53)/4;sc.fillStyle=C.dim;sc.fillText((i*span/4).toFixed(span<1?2:1)+' s',x,136);}if(measure){sc.setLineDash([3,3]);sc.strokeStyle='#c6ae96';for(const x of[sw*.34,sw*.69]){sc.beginPath();sc.moveTo(x,28);sc.lineTo(x,119);sc.stroke();}sc.setLineDash([]);}}
function resize(){const rect=canvas.getBoundingClientRect();W=Math.max(1,rect.width);H=rect.height||486;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const sw=scope.clientWidth;scope.width=Math.max(1,Math.round(sw*dpr));scope.height=Math.round(142*dpr);sc.setTransform(dpr,0,0,dpr,0,0);worldDirty=true;drawWorld();drawScope();}
function renderNetInspector(container){
  const p=selectedPart(),boardIndex=inspectedHole?.board??p?.board??boards.findIndex(b=>boardProfile(b).hasRails),board=boards[boardIndex];
  const selected=inspectedHole&&allBoardHoles().find(h=>h.id===inspectedHole.id);
  const direct=selected?connectedHoles(selected,false):[],connected=selected?connectedHoles(selected,true):[];
  const summary=selected?(selected.kind==='terminal'?`At column ${selected.col}, ${selected.side==='A-E'?'A–E':'F–J'} share one five-contact metal clip. The other half is isolated.`:`This is the ${selected.rail} rail${selected.segment==='all'?'':', segment '+selected.segment}. Only contacts on this conductor share its connection.`):'Choose a breadboard hole to see its connected contacts. A–E and F–J are separate five-hole strips at each numbered column.';
  const rails=boardProfile(board).hasRails?`<label class="cw-field">BB—${String(boardIndex+1).padStart(2,'0')} power rails<select id="cw-rail-topology"><option value="continuous"${board.railMode!=='split'?' selected':''}>Continuous</option><option value="split"${board.railMode==='split'?' selected':''}>Split midway</option></select></label><p class="cw-inspector-sub" style="margin-top:9px">Opposite-side rails and +/− rails stay separate. A jumper can join conductors.</p>`:'';
  container.innerHTML=`<span class="cw-mono">ELECTRICAL CONNECTIONS</span><h3>${selected?escapeHTML(selected.label):'Follow a connection.'}</h3><p class="cw-inspector-sub">${boards.some(b=>!boardProfile(b).external)?summary:'Wire connections between device terminals are listed below.'}</p>${selected?`<div class="cw-keyvals"><div><span>Internal strip</span><strong>${direct.length} contacts</strong></div><div><span>With jumpers</span><strong>${connected.length} contacts</strong></div></div>`:''}${rails}${p&&footprint(p).length?'<button type="button" class="outline cursor-interaction" id="cw-inspect-pin">Inspect selected part’s first pin</button>':''}<hr class="cw-inspector-rule"><span class="cw-mono">WIRE CONNECTIONS</span><div class="cw-inspector-list"></div>`;
  $('#cw-rail-topology')?.addEventListener('change',e=>{checkpoint('Change power-rail topology');board.railMode=e.target.value;const id=inspectedHole?.id;inspectedHole=allBoardHoles().find(h=>h.id===id)||null;renderAll();save();});
  const button=$('#cw-inspect-pin');if(button)button.addEventListener('click',()=>{const pin=worldContacts(p)[0];inspectedHole=allBoardHoles().find(h=>holeKey(h.x,h.y)===holeKey(pin.point[0],pin.point[1]));layers.nets=true;renderAll();});
}

function renderInspector(){const container=$('#cw-inspector-content'),p=selectedPart();
  if(panel==='nets'){renderNetInspector(container);return;}
  if(panel==='controls'){let t=timing();container.innerHTML=`<span class="cw-mono">CIRCUIT CONTROLS</span><h3>${power?(paused?'Paused.':'Running.'):'Ready to run.'}</h3><p class="cw-inspector-sub">${names[project]}</p><div class="cw-keyvals"><div><span>Supply</span><strong>5.0 V</strong></div><div><span>Time</span><strong>${simTime.toFixed(2)} s</strong></div><div><span>Frequency</span><strong>${t.f.toFixed(3)} Hz</strong></div><div><span>Duty cycle</span><strong>${(t.duty*100).toFixed(1)}%</strong></div></div>`+(project==='adder'?`<label class="cw-field">Input A<input id="cw-input-a" type="range" min="0" max="3" value="${parts.find(p=>p.id==='SW1')?.value||0}"></label><label class="cw-field">Input B<input id="cw-input-b" type="range" min="0" max="3" value="${parts.find(p=>p.id==='SW2')?.value||0}"></label>`:project==='servo'?`<label class="cw-field">Target angle / <output id="cw-angle-out">${parts.find(p=>p.type==='servo')?.value||90}°</output><input id="cw-servo-angle" type="range" min="0" max="180" value="${parts.find(p=>p.type==='servo')?.value||90}"></label>`:'<hr class="cw-inspector-rule"><p class="cw-inspector-sub">Select R1, R2 or C1 to change the pulse timing.</p>');
    for(const [key,id] of[['a','SW1'],['b','SW2']]){const el=$('#cw-input-'+key);if(el)el.addEventListener('input',()=>{const q=parts.find(p=>p.id===id);if(q)q.value=Number(el.value);worldDirty=true;drawWorld();});if(el)el.addEventListener('change',save);}
    const el=$('#cw-servo-angle');if(el){el.addEventListener('input',()=>{const q=parts.find(p=>p.type==='servo');if(q)q.value=Number(el.value);$('#cw-angle-out').textContent=el.value+'°';worldDirty=true;drawWorld();});el.addEventListener('change',save);}return;
  }
  if(!p){container.innerHTML='<span class="cw-mono">WORKSPACE</span><h3>Make a connection.</h3><p class="cw-inspector-sub">Select a component to inspect it, or choose one from the parts drawer.</p>';return;}
  const meta=PARTS.find(q=>q.type===p.type)||{name:p.type,description:'Component'};let fields='';
  if(p.type==='chip'){fields=`<label class="cw-field">Device<select id="cw-device">${chips.map(c=>`<option value="${c.code}"${c.code===p.code?' selected':''}>${c.code} · ${c.description}</option>`).join('')}</select></label><label class="cw-field">Package<select id="cw-package"><option value=".3"${p.pitch!==.6?' selected':''}>DIP–${p.pins} / 0.3″</option><option value=".6"${p.pitch===.6?' selected':''}>DIP–${p.pins} / 0.6″</option></select></label>`;}
  else if(p.type==='resistor'||p.type==='trimmer')fields=`<label class="cw-field">Resistance<select id="cw-part-value">${[220,330,470,1000,4700,10000,22000,47000,68000,100000,1000000].map(v=>`<option value="${v}"${p.value===v?' selected':''}>${fmtR(v)}</option>`).join('')}</select></label>`;
  else if(['electrolytic','ceramic'].includes(p.type))fields=`<label class="cw-field">Capacitance<select id="cw-part-value">${[.01,.1,1,4.7,10,22,47,100].map(v=>`<option value="${v}"${p.value===v?' selected':''}>${v} µF</option>`).join('')}</select></label>`;
  else if(p.type==='servo')fields=`<label class="cw-field">Target angle / <output id="cw-selected-angle">${p.value}°</output><input id="cw-part-value" type="range" min="0" max="180" value="${p.value}"></label>`;
  else if(p.type==='dip')fields=`<label class="cw-field">Binary input<input id="cw-part-value" type="number" min="0" max="3" value="${p.value}"></label>`;
  else if(p.type==='label'||p.type==='lcd')fields=`<label class="cw-field">Text<input id="cw-part-text" type="text" maxlength="24" value="${escapeHTML(p.text||'NOTE')}"></label>`;
  else if(p.type==='supply'||p.type==='generator')fields=`<label class="cw-field">${p.type==='supply'?'Voltage / V':'Frequency / Hz'}<input id="cw-part-value" type="number" min="1" max="12" step=".1" value="${p.value}"></label>`;
  container.innerHTML=`<div class="cw-mono">SELECTED COMPONENT</div><h3>${escapeHTML(p.id)} <span style="color:var(--cw-dim);font-size:14px">/ ${escapeHTML(p.code||meta.name)}</span></h3><p class="cw-inspector-sub">${escapeHTML(chips.find(c=>c.code===p.code)?.description||meta.description)}</p>${fields}<hr class="cw-inspector-rule"><div class="cw-mono">PLACEMENT</div><div class="cw-keyvals"><div><span>X / Y</span><strong>${Math.round(p.x)} / ${Math.round(p.y)}</strong></div><div><span>Rotation</span><strong>${p.r||0}°</strong></div><div><span>Board</span><strong>${footprint(p).length?'BB—'+String((p.board||0)+1).padStart(2,'0'):'Bench'}</strong></div><div><span>Grid pitch</span><strong>2.54 mm</strong></div><div><span>Lead fit</span><strong>${footprint(p).length?(fitAudit([p]).errors.length?'Unseated':footprint(p).length+' seated'):'Jumper-connected'}</strong></div><div><span>Reference</span><strong>${escapeHTML(p.id)}</strong></div></div>${p.type==='chip'?'<hr class="cw-inspector-rule"><div class="cw-mono">PIN REFERENCE</div><div class="cw-pin-list">'+(p.code==='555'?['GND','TRIG','OUT','RESET','CTRL','THR','DIS','VCC']:Array.from({length:Math.min(p.pins,8)},(_,i)=>'PIN '+(i+1))).map((n,i)=>`<span><b>${i+1}</b>${n}</span>`).join('')+'</div>':''}<div class="cw-inspector-actions"><button type="button" id="cw-selected-rotate" class="outline cursor-interaction"><i data-lucide="rotate-cw" aria-hidden="true"></i>Rotate</button><button type="button" id="cw-selected-delete" class="cursor-interaction" aria-label="Delete selected component"><i data-lucide="trash-2" aria-hidden="true"></i>Delete</button></div>`;
  $('#cw-selected-rotate').addEventListener('click',rotateSelected);$('#cw-selected-delete').addEventListener('click',deleteSelected);
  const device=$('#cw-device');if(device)device.addEventListener('change',()=>{checkpoint('Change '+p.id+' device');const c=chips.find(c=>c.code===device.value);const next={...p,code:c.code,pins:c.pins};const fit=findPlacement(next,p.x,p.y,{maxShift:BB.pitch*4});if(!fit){toast('This package needs more free terminal columns.');renderInspector();return;}Object.assign(p,next,{x:fit.x,y:fit.y,board:fit.board});renderAll();save();});
  const pack=$('#cw-package');if(pack)pack.addEventListener('change',()=>{checkpoint('Change '+p.id+' package width');const next={...p,pitch:Number(pack.value)},fit=findPlacement(next,p.x,p.y,{maxShift:BB.pitch*3});if(!fit){toast('The wider pin pattern cannot fit in this location.');renderInspector();return;}Object.assign(p,next,{x:fit.x,y:fit.y,board:fit.board});renderAll();save();});
  const val=$('#cw-part-value');if(val){val.addEventListener(val.type==='range'?'input':'change',()=>{if(val.type!=='range')checkpoint('Change '+p.id+' value');p.value=Number(val.value);if($('#cw-selected-angle'))$('#cw-selected-angle').textContent=p.value+'°';worldDirty=true;drawWorld();drawScope();updateReadings();save();});}
  const tx=$('#cw-part-text');if(tx)tx.addEventListener('change',()=>{checkpoint('Edit '+p.id+' text');p.text=tx.value;drawWorld();save();});iconize();
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function setText(selector,value){const el=$(selector);const text=String(value);if(el.textContent!==text)el.textContent=text;}
function updateReadings(){const t=timing(),html=(project==='timer'?t.f.toFixed(3)+' Hz':project==='servo'?'50 Hz':'DC / 5 V')+`<small>${power?'LIVE':'TARGET'} / ${project==='timer'?(t.duty*100).toFixed(1)+'% DUTY':'OUTPUT'}</small>`;if($('#cw-frequency').innerHTML!==html)$('#cw-frequency').innerHTML=html;setText('#cw-object-count',boards.length+' BOARD'+(boards.length===1?'':'S')+' · '+parts.length+' PARTS · '+wires.length+' WIRES');setText('#cw-zoom-label',Math.round(camera.zoom*100)+'%');setText('#cw-project-name',names[project]);setText('#cw-stage-mode',view==='schematic'?'SCHEMATIC VIEW':circuitTopView()?'TOP VIEW':'PERSPECTIVE VIEW');setText('#cw-stage-label',placing?'PLACE / '+(placing.name||placing.code):boards.length?'BB—01 / 2.54 mm':'WORKBENCH');setText('#cw-status-text',placing?'PLACE '+(placing.name||placing.code).toUpperCase()+' · CLICK THE BOARD':power?(paused?'PAUSED':'RUNNING')+' · '+Math.floor(simTime)+' s':'READY · '+names[project].toUpperCase());setText('#cw-camera-help',view==='schematic'?'Drag to pan · Scroll to zoom':placing?'Click the board to place this component':activeTool==='wire'?'Click two breadboard holes to add a wire':activeTool==='select'?'Select a wire, part or board · Delete removes it':activeTool==='note'?'Click the board to place an annotation':'Drag to orbit · Shift + drag to pan · Scroll to zoom');}

function renderLayers(){for(const el of $$('[data-layer]'))el.setAttribute('aria-pressed',layers[el.dataset.layer]);$('#cw-scope').hidden=!layers.scope;}
function renderAll(){updateUndo();renderInspector();renderLayers();for(const el of $$('[data-view]'))el.setAttribute('aria-pressed',el.dataset.view===view);for(const el of $$('[data-tool]'))el.setAttribute('aria-pressed',el.dataset.tool===activeTool);for(const el of $$('[data-panel]'))el.setAttribute('aria-pressed',el.dataset.panel===panel);$('#cw-power').setAttribute('aria-pressed',power);$('#cw-power span').textContent=power?'Power off':'Power on';$('#cw-pause').setAttribute('aria-pressed',paused);updateReadings();worldDirty=true;resize();iconize();}

function openOverlay(id){closeOverlay();$(id).hidden=false;if(id==='#cw-library-overlay')renderCatalog();if(document.documentElement.dataset.embedded==='true')parent.postMessage({type:'ac:circuit-lab:focus'},location.origin);else root.scrollIntoView({block:'start',behavior:'instant'});$(id).querySelector('input:not([type=file]),button')?.focus({preventScroll:true});}
function closeOverlay(){for(const el of $$('.cw-overlay'))el.hidden=true;}
function openCatalog(mode = 'parts') {
  catalogMode = mode;
  catalogPage = 0;
  catalogCategory = 'all';
  search = '';
  $('#cw-library-search').value = '';

  setText('#cw-catalog-summary', `${PARTS.length} component types · ${chips.length} IC choices · ${BOARDS.length} boards`);
  setText('[data-catalog="parts"] span', PARTS.length);
  setText('[data-catalog="chips"] span', chips.length);
  setText('[data-catalog="boards"] span', BOARDS.length);

  rebuildCategories();
  openOverlay('#cw-library-overlay');
}
function rebuildCategories(){const cats=catalogMode==='parts'?[...new Set(PARTS.map(p=>p.category))]:catalogMode==='chips'?['74LS','74HC','74HCT','CD4000','Other','Custom']:[];$('#cw-library-category').innerHTML='<option value="all">All '+(catalogMode==='chips'?'families':'categories')+'</option>'+cats.map(c=>`<option value="${c}">${c}</option>`).join('');$('#cw-library-category').hidden=!cats.length;for(const b of $$('[data-catalog]'))b.setAttribute('aria-pressed',b.dataset.catalog===catalogMode);}
function renderCatalog(){const all=catalogMode==='parts'?PARTS:catalogMode==='boards'?BOARDS:chips;const matches=all.filter(p=>(catalogCategory==='all'||(p.category||p.family)===catalogCategory)&&((p.name||p.code)+' '+p.description+' '+(p.category||p.family)).toLowerCase().includes(search.toLowerCase()));const pageSize=root.clientWidth<520?6:12,pages=Math.max(1,Math.ceil(matches.length/pageSize));catalogPage=clamp(catalogPage,0,pages-1);$('#cw-catalog-grid').innerHTML=matches.slice(catalogPage*pageSize,(catalogPage+1)*pageSize).map(p=>`<button type="button" class="cw-catalog-item cursor-interaction" data-catalog-item="${p.type||p.code}"><i data-lucide="${p.icon||'cpu'}" aria-hidden="true"></i><span><strong>${escapeHTML(p.name||p.code)}</strong><small>${escapeHTML(catalogMode==='chips'?p.description+' / DIP–'+p.pins:p.description)}</small></span></button>`).join('')||'<p class="cw-empty">No components match this search.</p>';$('#cw-catalog-count').textContent=matches.length+' '+(catalogMode==='parts'?'component types':catalogMode==='chips'?'chip choices':'boards');$('#cw-catalog-page').textContent=(catalogPage+1)+' / '+pages;$('#cw-catalog-prev').disabled=catalogPage===0;$('#cw-catalog-next').disabled=catalogPage===pages-1;for(const el of $$('[data-catalog-item]'))el.addEventListener('click',()=>{const id=el.dataset.catalogItem;if(catalogMode==='parts'&&id==='chip'){catalogMode='chips';catalogPage=0;catalogCategory='all';rebuildCategories();renderCatalog();return;}const item=all.find(p=>(p.type||p.code)===id);placing={...item,kind:catalogMode};closeOverlay();activeTool='select';renderAll();toast('Click the board to place '+(item.name||item.code));});iconize();}
function placeAt(x,y){
  if(placing.kind==='boards'){
    checkpoint('Add '+placing.name);boards.push({type:placing.type,x:Math.round(x/BB.pitch)*BB.pitch,y:Math.round(y/BB.pitch)*BB.pitch,railMode:'continuous'});
  }else{
    const type=placing.kind==='chips'?'chip':placing.type,p=defaultPart(type,x,y);
    let stem=type==='chip'?'U':type==='resistor'?'R':['electrolytic','ceramic'].includes(type)?'C':type==='led'?'D':type==='servo'?'M':'P',i=1;
    while(parts.some(q=>q.id===stem+i))i++;p.id=stem+i;
    if(type==='chip'){p.code=placing.code||'555';p.pins=placing.pins||8;p.pitch=placing.pitch??(p.pins>=24?.6:.3);}
    if(footprint(p).length){const fit=findPlacement(p,x,y,{maxShift:BB.pitch*4});if(!fit){toast('The complete pin pattern cannot fit here. Choose free terminal holes.');return;}Object.assign(p,{x:fit.x,y:fit.y,board:fit.board,fit:true});}
    else if(EXTERNAL_PARTS.has(type)){const profile=boardProfile(boards[0]);if(profile&&!profile.external&&Math.abs(x-boards[0].x)<profile.halfX+50&&Math.abs(y-boards[0].y)<profile.halfY+40)p.x=boards[0].x+profile.halfX+80;}
    checkpoint('Add '+(placing.name||placing.code));parts.push(p);selected=p.id;
  }
  placing=null;renderAll();save();
}
function rotateSelected(){
  const p=selectedPart();if(!p)return;const candidate={...p,r:((p.r||0)+90)%360};
  const fit=findPlacement(candidate,p.x,p.y,{maxShift:BB.pitch*3});
  if(!fit){toast('That rotation would leave pins off the holes or joined in one terminal strip.');return;}
  checkpoint('Rotate '+p.id);Object.assign(p,{r:candidate.r,x:fit.x,y:fit.y,board:fit.board,fit:footprint(p).length?true:null});renderAll();save();
}

function deleteSelected(){deleteSceneItem(selectedSceneItem());}
function setTool(tool){activeTool=tool;placing=null;wireStart=null;for(const b of $$('[data-tool]'))b.setAttribute('aria-pressed',b.dataset.tool===tool);canvas.style.cursor=tool==='orbit'?'grab':tool==='pan'?'move':'crosshair';$('#cw-camera-help').textContent=tool==='wire'?'Click two breadboard holes to add a wire':tool==='select'?'Select a wire, part or board · Delete removes it':tool==='note'?'Click the board to place an annotation':'Drag to orbit · Shift + drag to pan · Scroll to zoom';updateReadings();worldDirty=true;drawWorld();save();}
const pointers=new Map();let gesture=null;
canvas.addEventListener('pointerdown',e=>{
  if(e.button===2)return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  const point=screenWorld(e.offsetX,e.offsetY),hit=e.button===0&&activeTool==='select'&&!placing?pickSceneItem(e.offsetX,e.offsetY):null;
  const part=hit?.kind==='part'&&point.valid?hit.item:null;
  gesture={x:e.offsetX,y:e.offsetY,lastX:e.offsetX,lastY:e.offsetY,moved:false,button:e.button,world:point,hit,part,partOriginal:part?copy(part):null};
  if(pointers.size===2){
    const a=[...pointers.values()];
    gesture.pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
    gesture.zoom=camera.zoom;
  }
  canvas.classList.add('dragging');
});
canvas.addEventListener('pointermove',e=>{if(!gesture||!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});const dx=e.offsetX-gesture.lastX,dy=e.offsetY-gesture.lastY;if(Math.hypot(e.offsetX-gesture.x,e.offsetY-gesture.y)>3)gesture.moved=true;
  if(pointers.size===2){const a=[...pointers.values()],distance=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(gesture.pinch)camera.zoom=clamp(gesture.zoom*distance/gesture.pinch,.02,4);}
  else if(view==='schematic'||activeTool==='pan'||e.shiftKey||gesture.button===1){camera.panX+=dx;camera.panY+=dy;}
  else if(activeTool==='orbit'){camera.yaw+=dx*.008;camera.elevation=clamp(camera.elevation+dy*.006,.18,Math.PI/2);}
  else if(activeTool==='select'&&gesture.part){const w=screenWorld(e.offsetX,e.offsetY);const candidate=findPlacement(gesture.part,gesture.partOriginal.x+w.x-gesture.world.x,gesture.partOriginal.y+w.y-gesture.world.y,{maxShift:BB.pitch*3});if(w.valid&&candidate){gesture.part.x=candidate.x;gesture.part.y=candidate.y;gesture.part.board=candidate.board;gesture.part.fit=footprint(gesture.part).length?true:null;}}
  gesture.lastX=e.offsetX;gesture.lastY=e.offsetY;worldDirty=true;drawWorld();
});
function pointerEnd(e){
  if(!gesture||!pointers.has(e.pointerId))return;
  const g=gesture;
  pointers.delete(e.pointerId);
  if(!g.moved&&g.button===0&&!pointers.size){
    const w=screenWorld(e.offsetX,e.offsetY);
    if(placing){if(w.valid===false)toast('Tilt the view or use Top to place a part here.');else placeAt(w.x,w.y);}
    else if(view==='build'){
      if(activeTool==='wire')creatorWireClick(e);
      else if(activeTool==='note'&&w.valid){checkpoint('Add an annotation');notes.push({x:w.x,y:w.y,text:'Inspect this connection'});}
      else if(activeTool==='select'&&g.hit&&!(g.hit.kind==='board'&&panel==='nets'&&layers.nets))selectSceneItem(g.hit);
      else{
        const part=activeTool==='select'?null:pickCircuitPart(e.offsetX,e.offsetY)?.part;
        if(part)selectSceneItem({kind:'part',item:part});
        else if(layers.nets)inspectHoleAt(e.offsetX,e.offsetY);
        else if(activeTool==='select'){selected=null;sceneSelection=null;renderAll();}
      }
    }
  }
  if(g.moved&&g.part){
    const after=copy(g.part);
    Object.assign(g.part,g.partOriginal);
    checkpoint('Move '+g.part.id);
    Object.assign(g.part,after);
    renderInspector();
  }
  if(!pointers.size){gesture=null;canvas.classList.remove('dragging');save();}
  drawWorld();
}
canvas.addEventListener('pointerup',pointerEnd);canvas.addEventListener('pointercancel',e=>{pointers.clear();gesture=null;canvas.classList.remove('dragging');});canvas.addEventListener('wheel',e=>{if(document.documentElement.dataset.embedded==='true'&&document.activeElement!==canvas&&!e.ctrlKey&&!e.metaKey)return;e.preventDefault();camera.zoom=clamp(camera.zoom*Math.exp(-e.deltaY*.0013),.02,4);updateReadings();drawWorld();save();},{passive:false});
function startLoop(){if(!raf){lastFrame=0;raf=requestAnimationFrame(tick);}}
let lastScopeDraw=0,lastUiDraw=0,lastHighState=null;
function tick(now){raf=0;if(!power||paused||!visible)return;if(lastFrame)simTime+=Math.min(now-lastFrame,100)/1000*simSpeed;lastFrame=now;const high=outputHigh();if(worldDirty||high!==lastHighState){drawWorld();lastHighState=high;}if(now-lastScopeDraw>70){drawScope();lastScopeDraw=now;}if(now-lastUiDraw>300){updateReadings();lastUiDraw=now;}raf=requestAnimationFrame(tick);}
function setPower(on){power=on;paused=false;lastFrame=0;if(!on){cancelAnimationFrame(raf);raf=0;}renderAll();if(on)startLoop();save();}
let visible=true;new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;}else if(power&&!paused)startLoop();}).observe(root);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(power&&!paused)startLoop();});
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvCell(v){return '"'+String(v).replaceAll('"','""')+'"';}
function openExport(){openUtility('EXPORT / BUILD','From the screen to the bench.','Choose a project file, a picture, or a component list.',`<div class="cw-feature-list"><div><strong>Project data</strong>Component placements, values, rotations, boards, wires and annotations.</div><div><strong>Bill of materials</strong>Reference names, device models, values and package sizes.</div><div><strong>Workspace image</strong>The current blueprint camera angle or schematic view.</div><div><strong>Scope data</strong>The selected time span as a sampled output waveform.</div></div><div class="cw-export-buttons"><button type="button" class="primary cursor-interaction" data-export="json">Project JSON</button><button type="button" class="outline cursor-interaction" data-export="bom">BOM CSV</button><button type="button" class="outline cursor-interaction" data-export="png">Workspace PNG</button><button type="button" class="outline cursor-interaction" data-export="scope">Scope CSV</button><button type="button" class="outline cursor-interaction" id="cw-import">Import project</button><input type="file" id="cw-import-file" accept="application/json,.json" hidden></div>`);for(const b of $$('[data-export]'))b.addEventListener('click',()=>{const kind=b.dataset.export;if(kind==='json')download('circuit-lab-project.json',JSON.stringify({format:'ac-circuit-lab-design',version:1,...snapshot()},null,2),'application/json');if(kind==='bom')download('circuit-lab-bom.csv','Reference,Component,Model,Value,Package\n'+parts.map(p=>[p.id,p.type,p.code||'',p.type==='resistor'?fmtR(p.value):p.value||'',p.pins?'DIP-'+p.pins:''].map(csvCell).join(',')).join('\n'),'text/csv');if(kind==='png'){const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='circuit-lab-blueprint.png';a.click();}if(kind==='scope'){const t=timing(),span=Number($('#cw-scope-span').value);download('circuit-lab-scope.csv','Time_s,Output_V\n'+Array.from({length:1001},(_,i)=>{let ti=i/1000*span;return ti.toFixed(6)+','+(power&&((ti*t.f)%1)<t.duty?5:0);}).join('\n'),'text/csv');}});$('#cw-import').addEventListener('click',()=>$('#cw-import-file').click());$('#cw-import-file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data.format!=='ac-circuit-lab-design'||!Array.isArray(data.parts)||data.parts.length>100||!Array.isArray(data.wires)||!Array.isArray(data.boards)||!names[data.project]||!data.parts.every(p=>typeof p.type==='string'&&typeof p.id==='string'&&Number.isFinite(p.x)&&Number.isFinite(p.y)))throw Error();checkpoint('Import project');restore(data);closeOverlay();save();toast('Project imported.');}catch{toast('Choose a valid Circuit Lab project JSON file.');}});iconize();}
function openUtility(kicker,title,subtitle,html){$('#cw-utility-kicker').textContent=kicker;$('#cw-utility-title').textContent=title;$('#cw-utility-subtitle').textContent=subtitle;$('#cw-utility-body').innerHTML=html;openOverlay('#cw-utility-overlay');iconize();}
function showHistory(){openUtility('PROJECT HISTORY','Every change has a way back.','Your edits in this design preview.',history.length?'<div class="cw-inspector-list">'+history.slice().reverse().map((h,i)=>`<button type="button" class="cursor-interaction" data-history="${history.length-i-1}"><span>${escapeHTML(h.label)}</span><span>Restore →</span></button>`).join('')+'</div>':'<p class="cw-empty">Move a component, change a value, or draw a wire to begin the history.</p>');for(const el of $$('[data-history]'))el.addEventListener('click',()=>{const i=Number(el.dataset.history);restore(history[i].state);history=history.slice(0,i);future=[];closeOverlay();updateUndo();save();});}
$('#cw-quick-parts').innerHTML=['chip','resistor','led','supply','electrolytic','dip','servo','nano'].map((type,i)=>{const p=PARTS.find(q=>q.type===type);return`<button type="button" data-quick="${type}" class="cursor-interaction"><i data-lucide="${p.icon}" aria-hidden="true"></i>${p.name}<span>${String(i+1).padStart(2,'0')}</span></button>`;}).join('');
for(const el of $$('[data-quick]'))el.addEventListener('click',()=>{const p=PARTS.find(q=>q.type===el.dataset.quick);if(p.type==='chip')return openCatalog('chips');placing={...p,kind:'parts'};setTool('select');placing={...p,kind:'parts'};renderAll();toast('Click the board to place '+p.name);});
for(const id of ['#cw-browse','#cw-library-plus','#cw-all-components'])$(id).addEventListener('click',()=>openCatalog());
for(const el of $$('[data-board]'))el.addEventListener('click',()=>{placing={...BOARDS.find(b=>b.type===el.dataset.board),kind:'boards'};activeTool='select';renderAll();toast('Click the workspace to place the board.');});
for(const el of $$('[data-tool]'))el.addEventListener('click',()=>setTool(el.dataset.tool));
for(const el of $$('[data-view]'))el.addEventListener('click',()=>{view=el.dataset.view;renderAll();save();});
for(const el of $$('[data-panel]'))el.addEventListener('click',()=>{panel=el.dataset.panel;renderAll();save();});
for(const el of $$('[data-layer]'))el.addEventListener('click',()=>{const key=el.dataset.layer;layers[key]=!layers[key];if(key==='nets'&&layers.nets)panel='nets';if(key==='warnings'&&layers.warnings){creatorVerify();}if(false)openUtility('WORKSPACE CHECKS','Inspect before you build.','Placement review for the design preview.',`<div class="cw-feature-list"><div><strong>${boards.length} board${boards.length===1?'':'s'}</strong>Workspace board instances.</div><div><strong>${parts.length} components</strong>Each with its own reference and editable placement.</div><div><strong>${wires.length} jumper wires</strong>Endpoint pairs available in the Nets panel.</div><div><strong>Electrical diagnostics</strong>Full pin-level fault checking belongs to the circuit simulation implementation.</div></div>`);renderAll();save();});
for(const el of $$('[data-catalog]'))el.addEventListener('click',()=>{catalogMode=el.dataset.catalog;catalogCategory='all';catalogPage=0;rebuildCategories();renderCatalog();});
$('#cw-library-search').addEventListener('input',e=>{search=e.target.value;catalogPage=0;renderCatalog();});$('#cw-library-category').addEventListener('change',e=>{catalogCategory=e.target.value;catalogPage=0;renderCatalog();});$('#cw-catalog-prev').addEventListener('click',()=>{catalogPage--;renderCatalog();});$('#cw-catalog-next').addEventListener('click',()=>{catalogPage++;renderCatalog();});
for(const el of $$('[data-close-overlay]'))el.addEventListener('click',closeOverlay);
$('#cw-projects').addEventListener('click',()=>openOverlay('#cw-project-overlay'));for(const el of $$('[data-example]'))el.addEventListener('click',()=>loadExample(el.dataset.example));
$('#cw-undo').addEventListener('click',undo);$('#cw-redo').addEventListener('click',redo);$('#cw-history').addEventListener('click',showHistory);$('#cw-exports').addEventListener('click',()=>openExport());$('#cw-rotate-part').addEventListener('click',rotateSelected);
$('#cw-power').addEventListener('click',()=>setPower(!power));$('#cw-pause').addEventListener('click',()=>{if(!power)return;paused=!paused;renderAll();if(!paused)startLoop();else{cancelAnimationFrame(raf);raf=0;}});$('#cw-step').addEventListener('click',()=>{power=true;paused=true;simTime+=.1;cancelAnimationFrame(raf);raf=0;renderAll();});$('#cw-speed').addEventListener('change',e=>simSpeed=Number(e.target.value));
$('#cw-iso').addEventListener('click',()=>{camera.yaw=-.31;camera.elevation=.81;view='build';$('#cw-iso').setAttribute('aria-pressed',true);$('#cw-top').setAttribute('aria-pressed',false);renderAll();save();});$('#cw-top').addEventListener('click',()=>{camera.yaw=0;camera.elevation=Math.PI/2;view='build';$('#cw-top').setAttribute('aria-pressed',true);$('#cw-iso').setAttribute('aria-pressed',false);renderAll();save();});
$('#cw-zoom-in').addEventListener('click',()=>{camera.zoom=clamp(camera.zoom*1.18,.02,4);updateReadings();drawWorld();save();});$('#cw-zoom-out').addEventListener('click',()=>{camera.zoom=clamp(camera.zoom/1.18,.02,4);updateReadings();drawWorld();save();});$('#cw-fit').addEventListener('click',()=>{camera.panX=12;camera.panY=18;camera.cx=0;camera.cy=0;camera.zoom=1;drawWorld();updateReadings();save();});
$('#cw-scope-span').addEventListener('change',drawScope);$('#cw-measure').addEventListener('click',()=>{measure=!measure;$('#cw-measure').setAttribute('aria-pressed',measure);drawScope();});$('#cw-scope-save').addEventListener('click',()=>{const a=document.createElement('a');a.href=scope.toDataURL('image/png');a.download='circuit-lab-scope.png';a.click();});
root.addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(key==='escape'){e.preventDefault();closeOverlay();placing=null;wireStart=null;setTool('orbit');return;}if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;if(e.ctrlKey||e.metaKey){if(key==='z'){e.preventDefault();if(e.shiftKey)redo();else undo();}return;}if(key==='escape'){closeOverlay();placing=null;wireStart=null;setTool('orbit');}if(key==='v')setTool('select');if(key==='w')setTool('wire');if(key==='n')setTool('note');if(key==='r')rotateSelected();if(key==='p')openCatalog();if(key==='delete'||key==='backspace'){e.preventDefault();deleteSelected();}});
// User-authored circuits use the same netlist and solver as examples.
let labSimulator=new BreadboardSimulator(),labResult=null,labSignature='',labTopology='',labTitle='NAND logic study',labScope={part:'Y',pin:'IN'},labTrace=[],labHover=null,labExpected='1110';
Object.assign(names,{custom:'My circuit',logic:'NAND logic study',led:'LED and resistor'});
EXTERNAL_PARTS.add('logicinput');
PARTS.push({type:'logicinput',name:'Logic input',category:'Inputs',icon:'binary',description:'Switchable 0 / 1 voltage source with return'},{type:'probe',name:'Logic probe',category:'Instruments',icon:'scan-line',description:'Read voltage, logic state and waveform'});
const originalFootprint=footprint;footprint=p=>p.type==='probe'?[{label:'IN',x:0,y:0,root:[0,0,12]}]:originalFootprint(p);
const originalOccupied=occupiedHoles;occupiedHoles=(excluding=null,scene=parts)=>{const result=originalOccupied(excluding,scene);for(const wire of wires)for(const side of['a','b'])if(!wire[side+'Port']&&wire[side])result.add(holeKey(wire[side][0],wire[side][1]));return result;};
const originalPorts=externalPorts;externalPorts=p=>p.type==='logicinput'?[{label:'OUT',point:local(p,18,12,20)},{label:'GND',point:local(p,3,12,20)}]:originalPorts(p);
function creatorGraph(){
  const pads=allBoardHoles(),at=new Map(pads.map(h=>[holeKey(h.x,h.y),h])),parent=new Map();
  const find=x=>{if(!parent.has(x))parent.set(x,x);let r=x;while(parent.get(r)!==r)r=parent.get(r);while(parent.get(x)!==x){const n=parent.get(x);parent.set(x,r);x=n;}return r;};
  const join=(a,b)=>parent.set(find(a),find(b));for(const pad of pads)find(pad.group);
  const endpoint=(w,side)=>w[side+'Port']?'port:'+w[side+'Port'].part+':'+w[side+'Port'].pin:at.get(holeKey(w[side]?.[0]||0,w[side]?.[1]||0))?.group;
  for(const wire of wires){const a=endpoint(wire,'a'),b=endpoint(wire,'b');if(a&&b)join(a,b);}
  return{pads,at,find,endpoint,join};
}
electricalGroups=creatorGraph;
function creatorScene(overrides={}){
  const graph=creatorGraph(),components=parts.map(p=>{const nodes={};for(const pin of worldContacts(p)){const h=graph.at.get(holeKey(pin.point[0],pin.point[1]));nodes[pin.label]=graph.find(h?.group||'unseated:'+p.id+':'+pin.label);}for(const pin of externalPorts(p))nodes[pin.label]=graph.find('port:'+p.id+':'+pin.label);if(p.type==='nano')nanoPinNames.forEach((name,i)=>{nodes[name.split(' / ')[0]]=nodes[String(i+1)];});return{...p,value:overrides[p.id]??p.value,nodes};});
  const scene={parts:components,boardNodes:graph.pads.map(h=>graph.find(h.group)),requireBenchSupply:true,graph};const domains=circuitSupplyDomains(scene);scene.ground=domains.supplies[0]?.minus||components.find(p=>p.type==='supply')?.nodes['-']||'__ground';return scene;
}
function creatorRefresh(force=false){const signature=JSON.stringify([parts,wires,boards]);if(force||signature!==labSignature){const scene=creatorScene(),topology=JSON.stringify(scene.parts.map(p=>[p.id,p.type,p.code,p.nodes]));if(topology!==labTopology){labSimulator.reset();labTrace=[];labTopology=topology;}labSignature=signature;labResult=labSimulator.solve(scene,0,simTime);}return labResult;}
function creatorReset(){wireStart=null;labHover=null;labSimulator.reset();labSignature='';labTopology='';labTrace=[];simTime=0;creatorRefresh(true);}
function creatorInputChanged(){creatorRefresh(true);if(power)creatorAdvance(.00001);renderAll();save();}
function componentIsOn(p){return power&&!!labResult?.readings[p.id]?.on;}
function componentSegments(p){return power?(labResult?.readings[p.id]?.segments||[]):[];}
function creatorScopeValue(){return labResult?.readings[labScope.part]?.pins[labScope.pin]?.voltage??null;}
function creatorSample(){const value=creatorScopeValue();labTrace.push({t:simTime,v:value});if(labTrace.length>3500)labTrace.splice(0,labTrace.length-3500);}
function creatorAdvance(elapsed){creatorRefresh();const scene=creatorScene();let resolution=.002;for(const p of parts)if(p.type==='generator'||p.type==='oscillator'){const period=1/Math.max(.001,p.value||1),duty=p.type==='oscillator'?.5:p.duty??.5;resolution=Math.min(resolution,period*Math.min(duty,1-duty)/24);}const end=simTime+Math.min(elapsed,resolution*1000);let events=0;while(simTime<end-1e-10){if(++events>(globalThis.CircuitDevices?.eventBudget?.(scene,2000)??2000))throw Error('Component event rate exceeds this interactive circuit budget.');const next=globalThis.CircuitDevices?.nextEventTime(scene,simTime)??Infinity,time=Math.min(end,simTime+resolution,next),dt=time-simTime;simTime=time;labResult=labSimulator.solve(scene,dt,simTime);creatorSample();}}
const baseDrawWorld=drawWorld;drawWorld=()=>{creatorRefresh();baseDrawWorld();if(view!=='build')return;
  if(activeTool==='wire'||selectedPart()?.type==='logicinput')for(const p of parts)for(const port of externalPorts(p)){const q=projection(port.point);ctx.strokeStyle=C.orange;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(q.x,q.y,4.5,0,tau);ctx.stroke();ctx.font='11px ui-monospace,monospace';ctx.fillStyle=C.ink;ctx.textAlign='center';ctx.fillText(port.label,q.x,q.y-10);}
  if(layers.hidden&&selectedPart()){ctx.font='11px ui-monospace,monospace';ctx.fillStyle=C.orange;ctx.textAlign='center';for(const pin of worldContacts(selectedPart())){const q=projection(pin.point);ctx.fillText(pin.label,q.x,q.y+12);}}
  if(labHover&&(activeTool==='wire'||layers.nets)){const group=allBoardHoles().filter(h=>h.group===labHover.group);for(const h of group){const q=projection([h.x,h.y,1]);ctx.strokeStyle=C.orange;ctx.lineWidth=1;ctx.beginPath();ctx.arc(q.x,q.y,3.2,0,tau);ctx.stroke();}}
};
const baseGeneric=genericPart;genericPart=p=>{
  if(p.type==='logicinput'){localBox(p,0,0,0,52,36,18,C.top,selected===p.id?C.orange:C.ink);text3(p.id,local(p,-10,-5,19),C.dim,11);text3(String(p.value?1:0),local(p,13,-5,19),p.value?C.orange:C.ink,14);for(const port of externalPorts(p))circle3(...port.point,2,port.label==='OUT'?C.orange:C.ink,1);return;}
  if(p.type==='probe'){const pin=labResult?.readings[p.id]?.pins.IN;localBox(p,0,0,12,30,20,15,C.top);text3(power?(pin?.logic??'X'):'—',local(p,0,0,28),power&&pin?.logic===1?C.orange:C.ink,13);return;}
  if(p.type==='module'){localBox(p,0,0,7,102,28,8);for(let i=0;i<8;i++){const q=local(p,-42+i*BB.pitch,0,15);cylinder(q[0],q[1],15,3,5,C.top,power&&labResult?.readings[p.id]?.channels[String(i+1)]>.0001?C.orange:C.dim,8);}return;}
  baseGeneric(p);
};
const baseServo=servo;servo=p=>baseServo({...p,value:power?(labResult?.readings[p.id]?.angle??90):90});
matrix=p=>{localBox(p,0,0,7,100,96,13);for(let x=0;x<8;x++)for(let y=0;y<8;y++)circle3(...local(p,-36+x*10.3,-36+y*10.3,20.3),2.8,power&&labResult?.readings[p.id]?.channels[x+','+y]>.0001?C.orange:C.line,.7);};
outputHigh=()=>power&&(creatorScopeValue()??0)>2.5;
drawScope=()=>{const width=scope.clientWidth;if(!width)return;sc.clearRect(0,0,width,142);const span=Number($('#cw-scope-span').value),top=28,bottom=111,left=38,right=width-12,maxV=Math.max(6,Math.ceil(Math.max(0,...labTrace.map(s=>s.v??0))/2)*2),minV=Math.min(0,Math.floor(Math.min(0,...labTrace.map(s=>s.v??0))/2)*2),range=maxV-minV;
  sc.strokeStyle=C.line;sc.lineWidth=.5;for(let tick=0;tick<=3;tick++){const v=minV+tick*range/3,y=bottom-(bottom-top)*(v-minV)/range;sc.beginPath();sc.moveTo(left,y);sc.lineTo(right,y);sc.stroke();sc.fillStyle=C.dim;sc.font='10px ui-monospace,monospace';sc.textAlign='left';sc.fillText(v.toFixed(0)+' V',4,y+3);}
  sc.strokeStyle=C.orange;sc.lineWidth=1.5;sc.beginPath();let started=false;const points=labTrace.length?labTrace:[{t:Math.max(0,simTime-span),v:creatorScopeValue()},{t:simTime,v:creatorScopeValue()}];for(const sample of points){if(sample.t<simTime-span||sample.v===null){started=false;continue;}const x=left+(sample.t-(simTime-span))/span*(right-left),y=bottom-(clamp(sample.v,minV,maxV)-minV)/range*(bottom-top);if(started)sc.lineTo(x,y);else sc.moveTo(x,y);started=true;}sc.stroke();sc.fillStyle=C.dim;sc.font='10px ui-monospace,monospace';for(let i=0;i<=4;i++){const x=left+i*(right-left)/4;sc.fillText((Math.max(0,simTime-span+i*span/4)).toFixed(span<1?2:1)+' s',x-5,136);}if(measure){sc.setLineDash([3,3]);sc.strokeStyle=C.dim;for(const x of[width*.34,width*.69]){sc.beginPath();sc.moveTo(x,top);sc.lineTo(x,bottom);sc.stroke();}sc.setLineDash([]);}
};
function creatorEndpoint(p,pin){
  const port=externalPorts(p).find(p=>p.label===pin);if(port)return{point:port.point,port:{part:p.id,pin}};
  const contact=worldContacts(p).find(p=>p.label===String(pin));if(!contact)return null;const graph=creatorGraph(),h=graph.at.get(holeKey(contact.point[0],contact.point[1]));return h&&creatorFreeHole(h);
}
function creatorFreeHole(h){const occupied=occupiedHoles(),wireTips=new Set(wires.flatMap(w=>['a','b'].filter(side=>!w[side+'Port']).map(side=>holeKey(w[side][0],w[side][1]))));const free=allBoardHoles().filter(q=>q.group===h.group&&!occupied.has(holeKey(q.x,q.y))&&!wireTips.has(holeKey(q.x,q.y))).sort((a,b)=>Math.abs(a.y-h.y)-Math.abs(b.y-h.y))[0];return free?{point:[free.x,free.y,BB.tipZ],hole:free}:null;}
function creatorResolveTarget(text){text=text.trim();const port=text.match(/^([A-Za-z][A-Za-z0-9_]*)[.:](.+)$/);if(port){const part=parts.find(p=>p.id.toUpperCase()===port[1].toUpperCase());if(part)return creatorEndpoint(part,port[2]);}const match=text.match(/^(?:(\d+):)?([A-J]\d+|(?:UP|LOW)[+-](?:\s*\d+)?)$/i);if(!match)return null;const label=match[2].toUpperCase(),board=match[1]?Number(match[1])-1:0,h=allBoardHoles().find(h=>h.board===board&&(h.label===label||h.rail===label));return h?creatorFreeHole(h):null;}
function creatorConnect(a,b){if(!a||!b){toast('Choose free, exact source and destination holes, or a device terminal. No hole was substituted.');return false;}if(a.point.every((v,i)=>Math.abs(v-b.point[i])<.001)){toast('Choose two different terminals.');return false;}checkpoint('Add jumper');const wire={a:a.point,b:b.point,lift:22,high:false};if(a.port)wire.aPort=a.port;if(b.port)wire.bPort=b.port;wires.push(wire);wireStart=null;renderAll();save();return true;}
function creatorWireClick(e){let best=null;const offer=(endpoint)=>{const q=projection(endpoint.point),distance=Math.hypot(q.x-e.offsetX,q.y-e.offsetY);if(!best||distance<best.distance)best={...endpoint,distance};};for(const h of allBoardHoles())offer({point:[h.x,h.y,BB.surface],hole:h});for(const p of parts)for(const port of externalPorts(p))offer({point:port.point,port:{part:p.id,pin:port.label}});if(!best||best.distance>18){toast('Select a breadboard hole or a labeled instrument terminal.');return;}const endpoint=best.hole?creatorFreeHole(best.hole):best;if(!endpoint){toast('This strip has no free contact.');return;}if(!wireStart){wireStart={x:endpoint.point[0],y:endpoint.point[1],z:endpoint.point[2],endpoint};toast('Select the other hole or terminal.');drawWorld();}else creatorConnect(wireStart.endpoint,endpoint);}
canvas.addEventListener('pointermove',e=>{if(gesture||(!layers.nets&&activeTool!=='wire'))return;let nearest=null;for(const h of allBoardHoles()){const q=projection([h.x,h.y,h.z]),d=Math.hypot(q.x-e.offsetX,q.y-e.offsetY);if(d<12&&(!nearest||d<nearest.d))nearest={...h,d};}if(nearest?.id!==labHover?.id){labHover=nearest;drawWorld();}});
canvas.addEventListener('pointerleave',()=>{labHover=null;if(!gesture)drawWorld();});
const functionNotes={resistor:'Limits current according to I = V / R. Dissipation is I²R.',diode:'Conducts from pin 1 (anode) to pin 2 (cathode). Uses a 0.7 V forward-drop model.',led:'Current flows from A to K. Approximate forward drop: 2 V. Brightness follows current; add a series resistor.',rgb:'Common-cathode RGB LED. R/G/B anodes need separate current-limiting resistors.',ceramic:'Stores charge; I = C × dV/dt. Non-polarized. Values are in µF.',electrolytic:'Stores charge; observe +/− polarity. Charging and discharging follow the connected resistance.',trimmer:'Pins 1 and 3 span the full resistance; pin 2 is the adjustable wiper.',dip:'Four independent contacts: 1–8, 2–7, 3–6 and 4–5. An open switch needs a pull-up or pull-down to define logic.',push:'Pins 1–3 and 2–4 are permanently paired. Pressing joins the two pairs.',tact:'Pins 1–3 and 2–4 are permanently paired. Pressing joins the two pairs.',slide:'SPDT switch: common pin 2 connects to pin 1 or 3.',onoff:'Closed connects pins 1 and 2. Pin 3 is unused.',transistor:'NPN switching approximation. E/B/C are labeled explicitly. Base current controls collector conduction; this is not a transistor SPICE model.',supply:'Adjustable DC source. Connect + and − to different nodes. The − terminal sets the voltage reference.',generator:'Square-wave source. Frequency, amplitude and duty cycle determine the signal between + and −.',logicinput:'A 0 / 1 voltage instrument. OUT drives 0 V or 5 V relative to GND; connect its return to circuit ground.',probe:'High-impedance logic and voltage measurement relative to the source return.',seven:'Generic common-cathode 10-pin display: 3/8 common; 7=a, 6=b, 4=c, 2=d, 1=e, 9=f, 10=g, 5=dp. Confirm the real package before building.',matrix:'Generic row-anode 8×8 matrix. Row pins 9,14,8,12,1,7,2,5; column pins 13,3,4,10,6,11,15,16. Physical products vary.',module:'Eight independent LED pairs: 1–16 through 8–9. Each LED needs a series resistor.',buzzer:'A 100 Ω educational load; activation follows the voltage across its pins.',oscillator:'Powered square-wave oscillator: pin 4=VCC, 2=GND, 3=OUT, 1=NC. Frequency is adjustable.',servo:'Reads actual pulse widths at SIG relative to GND. A 1–2 ms pulse maps to 0–180°; use a 50 Hz generator. The displayed angle is model dependent.',crystal:'Passive frequency reference; it does not generate a clock on its own. Only its load capacitance is represented here.',label:'A visual annotation with no electrical connection.'};
function creatorFunction(p){if(p.type==='chip'&&p.code==='555')return'555 timer: RESET low forces OUT low; TRIG below 1/3 VCC sets OUT high; THRESH above 2/3 VCC resets OUT. DISCH connects to GND while OUT is low. CTRL changes the comparator thresholds.';return LogicModels.forPart(p)?.description||functionNotes[p.type]||'This catalog device requires a firmware, protocol, or electrical model before its behavior can be verified.';}
const referenceNotes={'90':'A decade counter built from divide-by-two and divide-by-five sections. Its independent reset inputs establish zero or nine. A verified section-level model is still required.','123':'Two retriggerable one-shot timers. Input transitions start a pulse; an external resistor and capacitor set its width. Retriggering extends the active pulse.','155':'Two enabled 2-to-4 decoder/demultiplexers with active-low outputs. The input and enable polarities differ between the two halves.','181':'A four-bit ALU with sixteen logic functions and sixteen arithmetic selections. M chooses the mode; S selects the function; carry pins cascade larger words.','189':'Sixteen four-bit RAM words with address selection, write enable and inverted output data.','299':'An eight-bit bidirectional universal shift register with hold, parallel load, left/right shift and three-state I/O.','4060':'A fourteen-stage ripple counter with an oscillator section. External RC or crystal circuitry establishes its clock; RESET stops and clears the divider.','4514':'A latched four-to-sixteen decoder. The latch stores the address and the inhibit input controls the decoded outputs.','4021':'An eight-stage parallel/serial input register; a control input loads the parallel word or enables serial shifting.','4026':'A decade counter with decoded seven-segment outputs, clock inhibit, display enable, reset and carry output.','4042':'Four D latches with a shared clock and clock-polarity selection. Data is captured or held according to the selected active clock level.','4043':'Four independent NOR set/reset latches with a shared three-state output enable. Set and reset are active high.','4044':'Four independent NAND set/reset latches with a shared three-state output enable. The latch inputs are active low.','4098':'Two retriggerable monostable timers. External RC components set the output pulse duration.','4538':'Two precision retriggerable/resettable monostable timers controlled by external timing resistors and capacitors.','4543':'BCD-to-seven-segment latch/decoder with blanking and a phase input for LCD drive.','MAX232':'Translates logic-level serial signals to and from RS-232 levels using drivers, receivers and a capacitor charge pump.','W65C02S':'A 65C02 microprocessor executes a program through its address, data and control buses. It needs instruction, memory-map and cycle-level peripheral models.','W65C22S':'A 65C22 interface adapter provides programmable parallel ports, timers and interrupt control through memory-mapped registers.','W65C51N':'A 65C51 asynchronous serial adapter connects a processor bus to configurable serial transmit and receive channels.'};
const modeledFunction=creatorFunction;creatorFunction=p=>LogicModels.forPart(p)||p.code==='555'||p.type!=='chip'?modeledFunction(p):referenceNotes[String(p.code).replace(/^74(?:LS|HCT|HC)/,'').replace(/^CD/,'')]||modeledFunction(p);
function creatorTable(headers,rows){return'<div class="cw-truth-wrap"><table class="cw-truth"><thead><tr>'+headers.map(h=>'<th>'+escapeHTML(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+escapeHTML(v??'X')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
function creatorPartTable(p){if(p.type==='chip'&&p.code==='555')return[['RESET','TRIG','THRESH','OUT'],['0','—','—','0'],['1','<⅓ VCC','—','1'],['1','>⅓ VCC','>⅔ VCC','0'],['1','>⅓ VCC','<⅔ VCC','hold']];if(p.code==='CUSTOM'){const m=LogicModels.forPart(p);if(!m)return null;return[[...m.inputs.map(pin=>'P'+pin),'P'+m.outputs[0]],...Array.from({length:2**m.inputs.length},(_,v)=>[...m.inputs.map((_,n)=>(v>>(m.inputs.length-n-1))&1),p.logicBits?.[v]||'1110'[v]])];}return LogicModels.truth(p.code);}
function creatorStatus(p){return p.type==='nano'?'ATmega328P firmware / GPIO / ADC model':p.type==='chip'?(p.code==='555'?'RC / comparator model':LogicModels.forPart(p)?'Pin-level logic model':'Reference only'):['lcd','vga','keyboard','serial','rgbmatrix'].includes(p.type)?'Reference only':'Electrical model';}
const baseInspector=renderInspector;renderInspector=()=>{creatorRefresh();const container=$('#cw-inspector-content'),p=selectedPart();
  if(panel==='controls'){container.innerHTML=`<span class="cw-mono">CIRCUIT INPUTS</span><h3>Your circuit.</h3><label class="cw-field">Project name<input id="cw-title-input" maxlength="48" value="${escapeHTML(labTitle)}"></label><div class="cw-input-list">${parts.filter(p=>['logicinput','dip','push','tact','onoff','slide'].includes(p.type)).map(p=>`<label class="cw-field">${escapeHTML(p.id)} / ${escapeHTML(PARTS.find(q=>q.type===p.type)?.name||p.type)}<select data-live-input="${p.id}">${Array.from({length:p.type==='dip'?16:2},(_,v)=>`<option value="${v}"${Number(p.value)===v?' selected':''}>${p.type==='logicinput'?v?'1 · HIGH':'0 · LOW':p.type==='dip'?v.toString(2).padStart(4,'0'):v?'Closed / pressed':'Open / released'}</option>`).join('')}</select></label>`).join('')||'<p class="cw-inspector-sub">Add a logic input or switch to control the circuit.</p>'}</div><hr class="cw-inspector-rule"><button class="outline cursor-interaction" id="cw-reset-state">Reset simulation</button><button class="outline cursor-interaction" id="cw-open-verify">Verify circuit</button>`;
    $('#cw-title-input').addEventListener('change',e=>{labTitle=e.target.value||'My circuit';updateReadings();save();});for(const el of container.querySelectorAll('[data-live-input]'))el.addEventListener('change',e=>{checkpoint('Set '+el.dataset.liveInput);parts.find(p=>p.id===el.dataset.liveInput).value=Number(e.target.value);creatorInputChanged();});$('#cw-reset-state').addEventListener('click',()=>{creatorReset();renderAll();});$('#cw-open-verify').addEventListener('click',creatorVerify);return;
  }
  if(panel==='logic'){container.innerHTML=`<span class="cw-mono">FUNCTION & TRUTH TABLE</span><h3>${escapeHTML(p?.code||p?.id||'Circuit')}</h3><p class="cw-inspector-sub">${p?escapeHTML(creatorFunction(p)):'Select a component to examine its function and pin states.'}</p>${p?'<span class="cw-model-label">'+creatorStatus(p)+'</span>':''}`;if(p){const table=creatorPartTable(p);if(table)container.innerHTML+=creatorTable(table[0],table.slice(1,17))+(table.length>17?'<p class="cw-inspector-sub">First 16 rows. Open the component lab to page through the complete table.</p>':'');else container.innerHTML+='<p class="cw-inspector-sub">'+(p.type==='chip'&&!LogicModels.forPart(p)?'A truth table is unavailable until a verified model is provided.':'This component is described by its electrical function rather than a Boolean truth table.')+'</p>';creatorPinReadings(container,p);}container.insertAdjacentHTML('beforeend','<button id="cw-logic-verify" type="button" class="outline cursor-interaction">Circuit truth table</button>');$('#cw-logic-verify').addEventListener('click',creatorVerify);return;}
  baseInspector();if(panel==='nets'){const list=container.querySelector('.cw-inspector-list');if(list)list.innerHTML=wires.map((w,i)=>`<div class="cw-wire-row"><span>${i+1}. ${escapeHTML(wireEndpointLabel(w,'a'))} → ${escapeHTML(wireEndpointLabel(w,'b'))}</span><button type="button" data-remove-wire="${i}" class="cursor-interaction" aria-label="Delete wire ${i+1}"><i data-lucide="trash-2" aria-hidden="true"></i></button></div>`).join('')||'<p class="cw-inspector-sub">No wires in this circuit.</p>';for(const b of container.querySelectorAll('[data-remove-wire]'))b.addEventListener('click',()=>deleteSceneItem({kind:'wire',item:wires[Number(b.dataset.removeWire)]}));return;}
  if(!p)return;container.insertAdjacentHTML('beforeend',`<hr class="cw-inspector-rule"><span class="cw-mono">HOW IT WORKS</span><p class="cw-inspector-sub">${escapeHTML(creatorFunction(p))}</p><button type="button" id="cw-part-logic" class="outline cursor-interaction">Function & truth table</button>`);$('#cw-part-logic').addEventListener('click',()=>{panel='logic';renderAll();});
  if(p.type==='logicinput'){container.insertAdjacentHTML('beforeend',`<label class="cw-field">Output level<select id="cw-logic-value"><option value="0"${!p.value?' selected':''}>0 / LOW</option><option value="1"${p.value?' selected':''}>1 / HIGH</option></select></label>`);$('#cw-logic-value').addEventListener('change',e=>{checkpoint('Toggle '+p.id);p.value=Number(e.target.value);creatorInputChanged();});}
  if(['push','tact','slide','onoff'].includes(p.type)){container.insertAdjacentHTML('beforeend',`<button type="button" id="cw-switch-state" class="outline cursor-interaction">${p.value?'Release / open':'Press / close'}</button>`);$('#cw-switch-state').addEventListener('click',()=>{checkpoint('Toggle '+p.id);p.value=p.value?0:1;creatorInputChanged();});}
  if(p.type==='dip'){const field=$('#cw-part-value');if(field){field.max='15';field.min='0';}}
  if(p.type==='trimmer'){container.insertAdjacentHTML('beforeend',`<label class="cw-field">Wiper / ${Math.round((p.position??.5)*100)}%<input id="cw-wiper" type="range" min="0" max="1" step=".01" value="${p.position??.5}"></label>`);$('#cw-wiper').addEventListener('input',e=>{p.position=Number(e.target.value);creatorRefresh(true);drawWorld();drawScope();});$('#cw-wiper').addEventListener('change',()=>{save();renderInspector();});}
  if(p.type==='generator'||p.type==='oscillator'){const field=$('#cw-part-value');if(field){field.min='.001';field.max='1000';field.step='.001';}container.insertAdjacentHTML('beforeend',`<label class="cw-field">Frequency / Hz<input id="cw-clock-frequency" type="number" min=".001" max="1000" step=".001" value="${p.value||1}"></label>${p.type==='generator'?`<label class="cw-field">Duty cycle / %<input id="cw-clock-duty" type="number" min=".1" max="99.9" step=".1" value="${(p.duty??.5)*100}"></label><label class="cw-field">Amplitude / V<input id="cw-clock-amplitude" type="number" min=".1" max="12" step=".1" value="${p.amplitude||5}"></label>`:''}`);for(const [id,key,scale] of[['#cw-clock-frequency','value',1],['#cw-clock-duty','duty',.01],['#cw-clock-amplitude','amplitude',1]])if($(id))$(id).addEventListener('change',e=>{const value=Number(e.target.value);if(!Number.isFinite(value)||value<=0)return;checkpoint('Configure clock');p[key]=value*scale;creatorInputChanged();});}
  creatorPinReadings(container,p);const pins=[...worldContacts(p).map(p=>p.label),...externalPorts(p).map(p=>p.label)];if(pins.length){container.insertAdjacentHTML('beforeend',`<hr class="cw-inspector-rule"><span class="cw-mono">CONNECT A JUMPER</span><label class="cw-field">From pin<select id="cw-connect-pin">${pins.map(pin=>`<option value="${pin}">${pin}</option>`).join('')}</select></label><label class="cw-field">To hole or terminal<input id="cw-connect-target" placeholder="A12, UP+, or PS1.+" aria-label="Jumper destination"></label><button type="button" id="cw-connect-add" class="outline cursor-interaction">Connect</button>`);$('#cw-connect-add').addEventListener('click',()=>creatorConnect(creatorUserStart(p,$('#cw-connect-pin').value),creatorResolveTarget($('#cw-connect-target').value,true)));}
};
function creatorPinReadings(container,p){const reading=labResult?.readings[p.id];if(!reading)return;container.insertAdjacentHTML('beforeend','<details class="cw-details"><summary>Live pin states / scope</summary><div class="cw-live-pins">'+Object.entries(reading.pins).map(([pin,r])=>`<button type="button" class="cw-live-pin cursor-interaction" data-scope-pin="${pin}" aria-label="Probe ${escapeHTML(p.id)} pin ${pin}"><span>${escapeHTML(r.label)}</span><span data-pin-reading="${pin}">${r.voltage===null?'floating':r.voltage.toFixed(2)+' V'} / ${r.logic}</span></button>`).join('')+'</div><p class="cw-inspector-sub">Select a pin to send its voltage to the scope.</p></details>');for(const button of container.querySelectorAll('[data-scope-pin]'))button.addEventListener('click',()=>{labScope={part:p.id,pin:button.dataset.scopePin};labTrace=[];creatorSample();drawScope();updateReadings();save();});}
function creatorWireLabel(w,side){const port=w[side+'Port'];if(port)return escapeHTML(port.part+'.'+port.pin);const q=w[side],h=allBoardHoles().find(h=>holeKey(h.x,h.y)===holeKey(q[0],q[1]));return h?escapeHTML(h.label):'unseated';}
function creatorTruthCircuit(){const inputs=parts.filter(p=>p.type==='logicinput'),outputs=parts.filter(p=>p.type==='probe'||p.type==='led');if(!inputs.length)return{error:'Add logic input instruments to define the truth-table inputs.'};if(inputs.length>8)return{error:'Exhaustive truth tables support up to 8 logic inputs (256 combinations).'};if(!outputs.length)return{error:'Add a logic probe or LED as a measured output.'};if(parts.some(p=>p.type==='chip'&&LogicModels.forPart(p)?.sequential||['generator','oscillator','ceramic','electrolytic','servo'].includes(p.type)||p.code==='555'))return{error:'This is a stateful or time-dependent circuit. Use pin function tables and the scope; a static truth table would discard its history.'};const headers=[...inputs.map(p=>p.id),...outputs.map(p=>p.id)],rows=[],faults=new Set();for(let value=0;value<2**inputs.length;value++){const overrides={},bits=inputs.map((p,i)=>{const bit=(value>>(inputs.length-i-1))&1;overrides[p.id]=bit;return bit;});const simulator=new BreadboardSimulator(),result=simulator.solve(creatorScene(overrides));for(const issue of result.issues)if(issue.level==='error'||issue.level==='unsupported')faults.add('Row '+(value+1)+' / '+issue.part+': '+issue.message);rows.push([...bits,...outputs.map(p=>p.type==='probe'?result.readings[p.id]?.pins.IN.logic??'X':result.readings[p.id]?.pins.A?.voltage===null||result.readings[p.id]?.pins.K?.voltage===null?'X':+(result.readings[p.id]?.on||false))]);}return{headers,rows,inputs:inputs.length,outputs,faults:[...faults]};}
function creatorVerify(){creatorRefresh();const issues=[...labResult.issues,...creatorWiringIssues(),...fitAudit().errors.map(message=>({level:'error',part:'Placement',message}))],unsupported=issues.filter(i=>i.level==='unsupported').length,errors=issues.filter(i=>i.level==='error').length,truth=creatorTruthCircuit();const valid=parts.length>0&&!unsupported&&!errors&&!truth.faults?.length;openUtility('VERIFY / USER CIRCUIT',valid?'Circuit checks complete.':parts.length?'Resolve the flagged connections.':'Start with a component.','Checks use the current wires, component values and pin states.',`<div class="cw-verification-summary" role="status">${parts.length} parts · ${wires.length} jumpers · ${errors} errors · ${unsupported} unmodeled devices</div><div class="cw-diagnostic-list">${issues.map(i=>`<div class="cw-diagnostic" data-level="${i.level}"><strong>${escapeHTML(i.part)} / ${escapeHTML(i.level)}</strong><span>${escapeHTML(i.message)}</span></div>`).join('')||'<p class="cw-inspector-sub">No electrical or placement faults found for the modeled devices.</p>'}</div><div class="cw-verify-layout"><section><span class="cw-mono">CIRCUIT TRUTH TABLE</span>${truth.error?'<p class="cw-inspector-sub">'+escapeHTML(truth.error)+'</p>':'<div id="cw-circuit-table-page">'+creatorTable(truth.headers,truth.rows.slice(0,16))+'</div>'+(truth.rows.length>16?'<div class="cw-row"><button id="cw-truth-prev" class="outline cursor-interaction">Previous</button><output id="cw-truth-page"></output><button id="cw-truth-next" class="outline cursor-interaction">Next</button></div>':'')+`<label class="cw-field">Expected ${escapeHTML(truth.outputs[0].id)} bits, in row order<input id="cw-expected-bits" value="${escapeHTML(labExpected)}" placeholder="For NAND: 1110" maxlength="256"></label><button type="button" id="cw-check-expected" class="outline cursor-interaction">Compare expected output</button><output id="cw-expected-result" class="cw-comparison" aria-live="polite"></output>${truth.faults.length?'<div class="cw-diagnostic-list">'+truth.faults.slice(0,8).map(f=>'<div class="cw-diagnostic" data-level="error">'+escapeHTML(f)+'</div>').join('')+'</div>':''}`}</section><section><span class="cw-mono">MODEL COVERAGE</span><p class="cw-inspector-sub">${CHIPS.filter(c=>LogicModels.get(c.code)||c.code==='555').length} catalog ICs have active logic or timer models. Unmodeled devices are flagged and cannot receive a verification pass. Analog parts use educational electrical approximations; timing excludes propagation delay.</p><a href="https://www.ti.com/lit/ds/symlink/sn74hc00.pdf" target="_blank" rel="noopener">Gate reference</a> · <a href="https://www.ti.com/lit/ds/symlink/sn74hc74.pdf" target="_blank" rel="noopener">Flip-flop reference</a> · <a href="https://www.ti.com/lit/ds/symlink/ne555.pdf" target="_blank" rel="noopener">555 reference</a></section></div>`);creatorTruthPages(truth);const compare=$('#cw-check-expected');if(compare)compare.addEventListener('click',()=>{labExpected=$('#cw-expected-bits').value.replace(/\s/g,'');const actual=truth.rows.map(row=>row[truth.inputs]).join(''),output=$('#cw-expected-result');if(!/^[01]+$/.test(labExpected)||labExpected.length!==truth.rows.length){output.textContent='Enter exactly '+truth.rows.length+' binary digits.';return;}const failures=truth.rows.map((row,i)=>row[truth.inputs]===Number(labExpected[i])?null:i+1).filter(Boolean);output.textContent=truth.faults.length?'Electrical errors prevent a verification pass.':failures.length?'Mismatch in row'+(failures.length>1?'s ':' ')+failures.join(', ')+'. Actual: '+actual:'PASS · all '+truth.rows.length+' input combinations match.';});}
function creatorBlank(type='half',title='My circuit'){checkpoint('New blank circuit');power=false;cancelAnimationFrame(raf);raf=0;parts=[];wires=[];notes=[];boards=[{type,x:0,y:0,railMode:'continuous'}];project='custom';labTitle=title;selected='';activeTool='select';panel='properties';camera={yaw:-.31,elevation:.81,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();save();}
function creatorNewDialog(){openUtility('NEW CIRCUIT','Build something of your own.','Start with an empty breadboard or a wired learning circuit.',`<label class="cw-field">Circuit name<input id="cw-new-name" maxlength="48" value="My circuit"></label><label class="cw-field">Breadboard<select id="cw-new-board"><option value="full" selected>Long / 830 contacts</option><option value="half">Half / 400 contacts</option><option value="mini">Mini / 170 contacts</option></select></label><div class="cw-export-buttons"><button type="button" id="cw-create-blank" class="primary cursor-interaction">Create blank circuit</button><button type="button" id="cw-create-led" class="outline cursor-interaction">LED starter</button><button type="button" id="cw-create-nand" class="outline cursor-interaction">Logic starter</button></div>`);$('#cw-create-blank').addEventListener('click',()=>creatorBlank($('#cw-new-board').value,$('#cw-new-name').value||'My circuit'));$('#cw-create-led').addEventListener('click',()=>creatorExample('led'));$('#cw-create-nand').addEventListener('click',()=>creatorExample('logic'));}
function creatorPlace(p){if(footprint(p).length){const fit=findPlacement(p,p.x,p.y);if(!fit)throw Error('No footprint fit for '+p.id);Object.assign(p,fit);}parts.push(p);return p;}
function creatorAutoJoin(id,pin,targetId,targetPin){const part=parts.find(p=>p.id===id),target=parts.find(p=>p.id===targetId);const a=creatorEndpoint(part,String(pin)),b=target?creatorEndpoint(target,String(targetPin)):creatorResolveTarget(targetId);if(!a||!b)throw Error('No free contact for '+id+'.'+pin+' → '+targetId+'.'+targetPin);const wire={a:a.point,b:b.point,high:false,lift:22};if(a.port)wire.aPort=a.port;if(b.port)wire.bPort=b.port;wires.push(wire);}
function creatorExample(kind,record=true){if(record)checkpoint('Open '+kind+' example');power=false;cancelAnimationFrame(raf);raf=0;parts=[];wires=[];notes=[];boards=[{type:'half',x:0,y:0,railMode:'continuous'}];project=kind==='led'?'led':kind==='logic'?'logic':kind;labTitle=kind==='led'?'LED and resistor':kind==='logic'?'NAND logic study':kind==='adder'?'Binary addition':'Servo pulse control';
  creatorPlace({type:'supply',id:'PS1',x:-245,y:-100,r:0,value:5});
  if(kind==='led'){creatorPlace({...defaultPart('resistor',-40,42),id:'R1',value:330});creatorPlace({...defaultPart('led',70,42),id:'D1'});creatorAutoJoin('PS1','+','UP+');creatorAutoJoin('PS1','-','UP-');creatorAutoJoin('R1','1','UP+');creatorAutoJoin('R1','2','D1','A');creatorAutoJoin('D1','K','UP-');selected='D1';labScope={part:'D1',pin:'A'};}
  else if(kind==='logic'||kind==='adder'){
    const adder=kind==='adder';creatorPlace({...defaultPart('chip',-36,0),id:'U1',code:adder?'74HC283':'74HC00',pins:adder?16:14});creatorPlace({type:'logicinput',id:'A',x:-245,y:-10,r:0,value:0});creatorPlace({type:'logicinput',id:'B',x:-245,y:65,r:0,value:0});creatorPlace({type:'probe',id:adder?'S0':'Y',x:114,y:42,r:0});if(adder)creatorPlace({type:'probe',id:'S1',x:138,y:42,r:0});else{creatorPlace({...defaultPart('resistor',48,54),id:'R1',value:1000});creatorPlace({...defaultPart('led',138,-42),id:'D1'});}
    creatorAutoJoin('PS1','+','UP+');creatorAutoJoin('PS1','-','UP-');for(const id of['A','B'])creatorAutoJoin(id,'GND','UP-');creatorAutoJoin('U1',adder?16:14,'UP+');creatorAutoJoin('U1',adder?8:7,'UP-');creatorAutoJoin('A','OUT','U1',adder?5:1);creatorAutoJoin('B','OUT','U1',adder?6:2);
    if(adder){for(const pin of[2,3,7,11,12,14,15])creatorAutoJoin('U1',pin,'UP-');creatorAutoJoin('U1',4,'S0','IN');creatorAutoJoin('U1',1,'S1','IN');labScope={part:'S0',pin:'IN'};}else{for(const pin of[4,5,9,10,12,13])creatorAutoJoin('U1',pin,'UP-');creatorAutoJoin('U1',3,'Y','IN');creatorAutoJoin('U1',3,'R1',1);creatorAutoJoin('R1',2,'D1','A');creatorAutoJoin('D1','K','UP-');labScope={part:'Y',pin:'IN'};}selected='U1';labExpected=adder?'0110':'1110';
  }else if(kind==='servo'){creatorPlace({type:'generator',id:'CLK1',x:-245,y:5,r:0,value:50,duty:.075,amplitude:5});creatorPlace({type:'servo',id:'M1',x:255,y:40,r:0,value:90});creatorAutoJoin('PS1','+','UP+');creatorAutoJoin('PS1','-','UP-');creatorAutoJoin('CLK1','-','UP-');creatorAutoJoin('M1','VCC','UP+');creatorAutoJoin('M1','GND','UP-');creatorAutoJoin('M1','SIG','CLK1','+');selected='CLK1';labScope={part:'M1',pin:'SIG'};}
  activeTool='select';view='build';panel='controls';camera={yaw:-.31,elevation:.81,zoom:.9,panX:30,panY:12,cx:0,cy:0};creatorReset();closeOverlay();renderAll();if(record)save();
}
const baseLoadExample=loadExample;loadExample=(which,record=true)=>{if(which==='timer'){baseLoadExample(which,record);labTitle='555 pulse generator';labScope={part:'U1',pin:'3'};creatorReset();renderAll();save();}else creatorExample(which,record);};
const baseUpdate=updateReadings;updateReadings=()=>{baseUpdate();setText('#cw-project-name',labTitle);const reading=creatorScopeValue();$('#cw-frequency').innerHTML=(reading===null?'—':reading.toFixed(2)+' V')+'<small>'+escapeHTML(labScope.part+'.'+labScope.pin)+' / '+(power?(paused?'PAUSED':'LIVE'):'PREVIEW')+'</small>';const label=$('.cw-scope-name');if(label)label.innerHTML='<span></span>'+escapeHTML(labScope.part+'.'+labScope.pin);setText('#cw-status-text',(power?(paused?'PAUSED':'RUNNING'):'READY')+' · '+labTitle.toUpperCase());if(activeTool==='wire')setText('#cw-camera-help','Choose two holes or instrument terminals');const p=selectedPart();if(p)for(const element of $$('[data-pin-reading]')){const r=labResult?.readings[p.id]?.pins[element.dataset.pinReading];if(r)element.textContent=(r.voltage===null?'floating':r.voltage.toFixed(2)+' V')+' / '+r.logic;}};
tick=now=>{raf=0;if(!power||paused||!visible)return;if(lastFrame)creatorAdvance(Math.min((now-lastFrame)/1000,.05)*simSpeed);lastFrame=now;drawWorld();drawScope();if(now-lastUiDraw>200){updateReadings();lastUiDraw=now;}raf=requestAnimationFrame(tick);};
setPower=on=>{power=on;paused=false;lastFrame=0;if(!on){cancelAnimationFrame(raf);raf=0;}creatorRefresh(true);renderAll();if(on)startLoop();save();};
const baseSnapshot=snapshot;snapshot=()=>({...baseSnapshot(),projectTitle:labTitle,scopeTarget:labScope});const baseRestore=restore;restore=s=>{baseRestore(s);labTitle=s.projectTitle||names[s.project]||'My circuit';labScope=s.scopeTarget||{part:parts[0]?.id,pin:'3'};creatorReset();renderAll();};
save=()=>{try{const privateContent={...snapshot(),camera,layers};if(JSON.stringify(privateContent).length>15000){circuitStore?.setWidgetState?.({modelContent:{design:'Blueprint circuit builder',project,selected,componentCount:parts.length,note:'Use Project JSON to preserve this large circuit.'},privateContent:{camera,layers}})?.catch?.(()=>{});return;}circuitStore?.setWidgetState?.({modelContent:{design:'Blueprint circuit builder',project,view,selected,activeTool,componentCount:parts.length},privateContent})?.catch?.(()=>{});}catch{}};
const baseHydrate=hydrate;hydrate=s=>{baseHydrate(s);if(s?.privateContent?.projectTitle)labTitle=s.privateContent.projectTitle;if(s?.privateContent?.scopeTarget)labScope=s.privateContent.scopeTarget;creatorReset();};
$('#cw-new-circuit').addEventListener('click',()=>creatorNewDialog());$('#cw-verify-circuit').addEventListener('click',creatorVerify);
const oldStep=$('#cw-step'),newStep=oldStep.cloneNode(true);oldStep.replaceWith(newStep);newStep.addEventListener('click',()=>{power=true;paused=true;cancelAnimationFrame(raf);raf=0;creatorAdvance(.01);renderAll();save();});
function initializeCreator(){creatorExample('logic',false);hydrate(circuitStore?.widgetState);renderAll();}
const creatorCatalog=renderCatalog;renderCatalog=()=>{creatorCatalog();for(const button of $$('[data-catalog-item]')){const id=button.dataset.catalogItem,meta=chips.find(c=>c.code===id);button.setAttribute('data-model',meta?(id==='555'||LogicModels.get(id)?'Active model':id==='CUSTOM'?'User truth table':'Reference only'):['lcd','vga','keyboard','serial','rgbmatrix'].includes(id)?'Reference only':catalogMode==='boards'?'Board geometry':'Active model');}};
function creatorDeviceLab(p){const model=LogicModels.forPart(p);if(!model)return;let state={},previous={},page=0;const input=Object.fromEntries(model.inputs.map(pin=>[pin,0])),ordered=[...model.inputs].sort((a,b)=>a-b);const render=()=>{const result=model.evaluate(input,state,previous,true),out=result.out||result;state=result.next||state;previous={...input};let table='';if(!model.sequential){const rows=Array.from({length:Math.min(16,2**ordered.length-page*16)},(_,n)=>{const value=page*16+n,i=Object.fromEntries(ordered.map((pin,j)=>[pin,(value>>(ordered.length-j-1))&1])),result=model.evaluate(i),o=result.out||result;return[ordered.map(pin=>i[pin]).join(''),model.outputs.map(pin=>o[pin]??'X').join('')];});table=creatorTable(['Input word','Output word'],rows)+`<div class="cw-row"><button class="outline cursor-interaction" id="cw-device-prev"${!page?' disabled':''}>Previous</button><span>${page+1} / ${Math.ceil(2**ordered.length/16)}</span><button class="outline cursor-interaction" id="cw-device-next"${(page+1)*16>=2**ordered.length?' disabled':''}>Next</button></div><p class="cw-inspector-sub">Input order: ${ordered.join(', ')}. Output order: ${model.outputs.join(', ')}.</p>`;}openUtility('COMPONENT LAB',p.code,'An isolated function test. The wired circuit is unchanged.',`<p class="cw-inspector-sub">${escapeHTML(model.description)}</p><div class="cw-test-inputs">${ordered.map(pin=>`<label class="cw-field">P${pin} ${escapeHTML(model.labels?.[pin]||'')}<select data-test-input="${pin}"><option value="0"${input[pin]===0?' selected':''}>0</option><option value="1"${input[pin]===1?' selected':''}>1</option><option value="X"${input[pin]==='X'?' selected':''}>X</option></select></label>`).join('')}</div><div class="cw-test-output">${model.outputs.map(pin=>`<span>P${pin} = ${out[pin]??'X'}</span>`).join('')}</div>${table}`);for(const field of $$('[data-test-input]'))field.addEventListener('change',e=>{input[field.dataset.testInput]=e.target.value==='X'?'X':Number(e.target.value);render();});if($('#cw-device-prev'))$('#cw-device-prev').addEventListener('click',()=>{page--;render();});if($('#cw-device-next'))$('#cw-device-next').addEventListener('click',()=>{page++;render();});};render();}
const creatorInspector=renderInspector;renderInspector=()=>{creatorInspector();const p=selectedPart(),container=$('#cw-inspector-content');if(!p||!['logic','properties'].includes(panel))return;
  if(p.code==='CUSTOM'&&panel==='properties'){container.insertAdjacentHTML('beforeend',`<details class="cw-details"><summary>Define custom logic</summary><label class="cw-field">Input pins, comma separated<input id="cw-custom-inputs" value="${escapeHTML(p.logicInputs||'1,2')}"></label><label class="cw-field">Output pin<input id="cw-custom-output" type="number" min="1" max="13" value="${p.logicOutput||3}"></label><label class="cw-field">Truth-table output bits<input id="cw-custom-bits" maxlength="64" value="${escapeHTML(p.logicBits||'1110')}"></label><button id="cw-custom-apply" class="outline cursor-interaction">Apply logic</button></details>`);$('#cw-custom-apply').addEventListener('click',()=>{const next={...p,logicInputs:$('#cw-custom-inputs').value,logicOutput:Number($('#cw-custom-output').value),logicBits:$('#cw-custom-bits').value.toUpperCase()};if(!LogicModels.forPart(next)){toast('Use 1–6 distinct input pins and 2ⁿ output bits. Pins 14/7 are reserved for power.');return;}checkpoint('Define custom chip');Object.assign(p,next);creatorInputChanged();});}
  if(LogicModels.forPart(p)){container.insertAdjacentHTML('beforeend','<button type="button" id="cw-component-lab" class="outline cursor-interaction">Open component lab</button>');$('#cw-component-lab').addEventListener('click',()=>creatorDeviceLab(p));}
};
function creatorWireColor(wire){const graph=creatorGraph(),node=graph.find(graph.endpoint(wire,'a')),v=labResult?.reachable.has(node)?labResult.voltages[node]:null;return v===null?C.line:v>2.5?C.orange:C.blue;}
function creatorTruthPages(truth){if(!truth.rows||truth.rows.length<=16)return;let page=0;const render=()=>{$('#cw-circuit-table-page').innerHTML=creatorTable(truth.headers,truth.rows.slice(page*16,(page+1)*16));$('#cw-truth-page').textContent=(page+1)+' / '+Math.ceil(truth.rows.length/16);$('#cw-truth-prev').disabled=!page;$('#cw-truth-next').disabled=(page+1)*16>=truth.rows.length;};$('#cw-truth-prev').addEventListener('click',()=>{page--;render();});$('#cw-truth-next').addEventListener('click',()=>{page++;render();});render();}
function creatorWiringIssues(){const issues=[],pads=allBoardHoles(),byPosition=new Map(),tips=new Map(),occupied=new Map(),add=(part,message)=>issues.push({level:'error',part,message});for(const pad of pads){const key=holeKey(pad.x,pad.y);if(byPosition.has(key)&&byPosition.get(key).board!==pad.board)add('Boards','Breadboards overlap at '+pad.label+'.');byPosition.set(key,pad);}for(const p of parts){const m=LogicModels.forPart(p);if(m&&p.pins!==m.pins)add(p.id,'The selected package does not match the electrical model pin count.');for(const pin of worldContacts(p)){const key=holeKey(pin.point[0],pin.point[1]);if(occupied.has(key))add(p.id,'A lead shares a physical hole with '+occupied.get(key)+'.');occupied.set(key,p.id);}}
  for(const [i,w]of wires.entries())for(const side of['a','b']){const ref=w[side+'Port'];if(ref){const p=parts.find(p=>p.id===ref.part);if(!p||!externalPorts(p).some(port=>port.label===ref.pin))add('Wire '+(i+1),'An instrument endpoint no longer exists.');continue;}const point=w[side];if(!point){add('Wire '+(i+1),'Missing endpoint.');continue;}const key=holeKey(point[0],point[1]);if(!byPosition.has(key))add('Wire '+(i+1),'An endpoint misses a breadboard hole.');if(occupied.has(key))add('Wire '+(i+1),'A jumper occupies the same hole as '+occupied.get(key)+'. Use another contact on that strip.');if(tips.has(key))add('Wire '+(i+1),'Two jumpers occupy the same physical hole.');tips.set(key,i);}
  return issues;
}
const compactInspector=renderInspector;renderInspector=()=>{compactInspector();const container=$('#cw-inspector-content');if(panel!=='properties'||!container.insertBefore)return;const action=container.querySelector('.cw-inspector-actions'),placement=container.querySelector('.cw-keyvals');if(action&&placement){let start=placement.previousElementSibling;if(start?.previousElementSibling?.tagName==='HR')start=start.previousElementSibling;const details=document.createElement('details');details.className='cw-details';const summary=document.createElement('summary');summary.textContent='Placement and pin reference';details.appendChild(summary);container.insertBefore(details,start);let node=start;while(node&&node!==action){const next=node.nextSibling;details.appendChild(node);node=next;}}
  const connect=container.querySelector('#cw-connect-pin');if(connect){const field=connect.closest('.cw-field'),start=field.previousElementSibling?.previousElementSibling,details=document.createElement('details');details.className='cw-details';const summary=document.createElement('summary');summary.textContent='Connect a jumper';details.appendChild(summary);if(start){container.insertBefore(details,start);let node=start;while(node&&node.id!=='cw-component-lab'&&!node.classList?.contains('cw-details')){const next=node.nextSibling;details.appendChild(node);node=next;}}}
  if(selectedPart()?.type==='generator')container.querySelector('#cw-part-value')?.closest('.cw-field')?.remove();
};
const measuredInspector=renderInspector;renderInspector=()=>{measuredInspector();if(panel!=='properties')return;const p=selectedPart(),container=$('#cw-inspector-content');if(!p)return;const r=labResult?.readings[p.id];if(['resistor','led','rgb','seven','buzzer','transistor'].includes(p.type)&&r)container.insertAdjacentHTML('beforeend',`<div class="cw-keyvals"><div><span>Measured current</span><strong data-current-reading>${(r.current*1000).toFixed(2)} mA</strong></div></div>`);
  if(p.type==='rgb'||p.type==='seven'){container.insertAdjacentHTML('beforeend',`<label class="cw-field">Display common<select id="cw-common-type"><option value="0"${!p.commonAnode?' selected':''}>Common cathode</option><option value="1"${p.commonAnode?' selected':''}>Common anode</option></select></label>`);$('#cw-common-type').addEventListener('change',e=>{checkpoint('Change display common');p.commonAnode=e.target.value==='1';creatorInputChanged();});}
  if(p.type==='servo'){const field=$('#cw-part-value');field?.closest?.('.cw-field')?.remove();container.insertAdjacentHTML('beforeend',`<div class="cw-keyvals"><div><span>Measured angle</span><strong data-angle-reading>${r?.angle===null?'No valid pulse':(r?.angle??0).toFixed(1)+'°'}</strong></div></div><p class="cw-inspector-sub">Adjust the connected generator’s duty cycle to change the pulse width.</p>`);}
};
const measuredReadings=updateReadings;updateReadings=()=>{measuredReadings();const p=selectedPart(),r=p&&labResult?.readings[p.id],current=$('[data-current-reading]'),angle=$('[data-angle-reading]');if(current&&r)current.textContent=(r.current*1000).toFixed(2)+' mA';if(angle&&r)angle.textContent=r.angle===null?'No valid pulse':(r.angle??0).toFixed(1)+'°';};
drawSchematic=()=>{const scale=Math.min(W/650,H/420)*camera.zoom;ctx.save();ctx.translate(W/2+camera.panX,H/2+camera.panY);ctx.scale(scale,scale);ctx.lineWidth=.8;ctx.font='11px ui-monospace,monospace';ctx.textAlign='center';const line=(pts,color=C.line)=>{ctx.strokeStyle=color;ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();};const graph=creatorGraph(),used=new Set();for(const p of parts)for(const pin of worldContacts(p)){const h=graph.at.get(holeKey(pin.point[0],pin.point[1]));if(h)used.add(h.group);}for(const w of wires)for(const side of['a','b'])if(!w[side+'Port']){const h=graph.at.get(holeKey(w[side][0],w[side][1]));if(h)used.add(h.group);}
  for(const group of used){const pads=graph.pads.filter(h=>h.group===group);if(pads.length)line(pads.map(h=>[h.x,h.y]));}
  for(const wire of wires){const a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b');if(a&&b)line([[a[0],a[1]],[a[0],(a[1]+b[1])/2],[b[0],(a[1]+b[1])/2],[b[0],b[1]]],/^#[0-9a-f]{6}$/i.test(wire.color||'')?wire.color:power?creatorWireColor(wire):C.blue);}
  for(const p of parts){const pins=worldContacts(p),chip=p.type==='chip',length=chip?Math.max(30,((p.pins||14)/2-1)*12+10):38,height=chip?24:22;ctx.fillStyle=C.bg;ctx.fillRect(p.x-length/2,p.y-height/2,length,height);ctx.strokeStyle=selected===p.id?C.orange:C.ink;ctx.strokeRect(p.x-length/2,p.y-height/2,length,height);ctx.fillStyle=C.ink;ctx.fillText(p.code||p.id,p.x,p.y+4);ctx.fillStyle=C.dim;ctx.fillText(p.id,p.x,p.y-height/2-10);for(const pin of pins){line([[pin.point[0],pin.point[1]],[p.x+(pin.point[0]-p.x)*.9,p.y+(pin.point[1]-p.y)*.6]],C.ink);ctx.beginPath();ctx.arc(pin.point[0],pin.point[1],1.6,0,tau);ctx.fill();}for(const port of externalPorts(p)){line([[p.x,p.y],[port.point[0],port.point[1]]],C.ink);ctx.fillText(port.label,port.point[0],port.point[1]+13);}if(p.type==='probe'){const r=labResult?.readings[p.id]?.pins.IN;ctx.fillText(r?.voltage===null?'X':(r?.voltage??0).toFixed(2)+' V',p.x,p.y+29);}}
  ctx.restore();
};
openExport=()=>{openUtility('SAVE / EXPORT','Keep your circuit.','Project data includes component values, custom truth tables, wiring and board topology.',`<div class="cw-export-buttons"><button type="button" id="cw-save-project" class="primary cursor-interaction">Project JSON</button><button type="button" id="cw-save-bom" class="outline cursor-interaction">BOM CSV</button><button type="button" id="cw-save-trace" class="outline cursor-interaction">Measured scope CSV</button><button type="button" id="cw-save-picture" class="outline cursor-interaction">Workspace PNG</button><button type="button" id="cw-load-project" class="outline cursor-interaction">Import project</button><input type="file" id="cw-load-file" accept="application/json,.json" hidden></div>`);$('#cw-save-project').addEventListener('click',()=>download('circuit-lab-project.json',JSON.stringify({format:'ac-circuit-lab-design',version:2,...snapshot()},null,2),'application/json'));$('#cw-save-bom').addEventListener('click',()=>download('circuit-lab-bom.csv','Reference,Component,Model,Value\n'+parts.map(p=>[p.id,p.type,p.code||'',p.value??''].map(csvCell).join(',')).join('\n'),'text/csv'));$('#cw-save-trace').addEventListener('click',()=>download('circuit-lab-scope.csv','Time_s,Voltage_V,Signal\n'+labTrace.map(s=>[s.t.toFixed(8),s.v===null?'':s.v.toFixed(6),csvCell(labScope.part+'.'+labScope.pin)].join(',')).join('\n'),'text/csv'));$('#cw-save-picture').addEventListener('click',()=>{const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='circuit-lab-blueprint.png';a.click();});$('#cw-load-project').addEventListener('click',()=>$('#cw-load-file').click());$('#cw-load-file').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data.format!=='ac-circuit-lab-design'||!validStoredScene(data))throw Error();checkpoint('Import user circuit');power=false;cancelAnimationFrame(raf);raf=0;restore(data);closeOverlay();renderAll();save();toast('Circuit imported.');}catch{toast('Choose a valid Circuit Lab project JSON file.');}});};

BOARDS.find(b=>b.type==='full').name='Long / 830 holes';
function creatorFitCamera(){const extents=[];for(const b of boards){const f=boardProfile(b);if(!f.external)for(const x of[b.x-f.halfX,b.x+f.halfX])for(const y of[b.y-f.halfY,b.y+f.halfY])for(const z of[-8.5*BB.unitsPerMM,45])extents.push([x,y,z]);}for(const p of parts)extents.push([p.x-36,p.y-25,0],[p.x+36,p.y+25,55]);if(!extents.length)return;camera.panX=0;camera.panY=0;camera.cx=0;camera.cy=0;camera.zoom=1;const points=extents.map(projection),left=Math.min(...points.map(p=>p.x)),right=Math.max(...points.map(p=>p.x)),top=Math.min(...points.map(p=>p.y)),bottom=Math.max(...points.map(p=>p.y));const factor=Math.min((W-140)/Math.max(1,right-left),(H-130)/Math.max(1,bottom-top),1.4);camera.zoom=clamp(factor,.35,2);camera.panX=(W/2-(left+right)/2)*camera.zoom;camera.panY=(H/2-(top+bottom)/2)*camera.zoom;drawWorld();updateReadings();}
const supplyRefresh=creatorRefresh;creatorRefresh=(force=false)=>{const r=supplyRefresh(force);if(power&&!r.power.ready){power=false;paused=false;cancelAnimationFrame(raf);raf=0;labTrace=[];toast(r.power.issues[0]?.message||'Connect the supply and return before running.');}return r;};
function creatorPowerBlocked(){const r=creatorRefresh();if(r.power.ready)return false;power=false;paused=false;cancelAnimationFrame(raf);raf=0;toast(r.power.issues[0]?.message||'Connect both supply terminals first.');renderAll();return true;}
setPower=on=>{if(on&&creatorPowerBlocked())return;power=on;paused=false;lastFrame=0;if(!on){cancelAnimationFrame(raf);raf=0;}creatorRefresh(true);renderAll();if(on)startLoop();save();};
const supplyAdvance=creatorAdvance;creatorAdvance=elapsed=>{if(creatorRefresh().power.ready)supplyAdvance(elapsed);};
const guardedStep=$('#cw-step'),supplyStep=guardedStep.cloneNode(true);guardedStep.replaceWith(supplyStep);supplyStep.addEventListener('click',()=>{if(creatorPowerBlocked())return;power=true;paused=true;cancelAnimationFrame(raf);raf=0;creatorAdvance(.01);renderAll();save();});
const oldFit=$('#cw-fit'),longFit=oldFit.cloneNode(true);oldFit.replaceWith(longFit);longFit.addEventListener('click',()=>{creatorFitCamera();save();});
const supplyDraw=drawWorld;drawWorld=()=>{supplyDraw();if(view!=='build')return;for(const p of parts.filter(p=>p.type==='supply')){for(const port of externalPorts(p)){const q=projection(port.point);ctx.font='12px ui-monospace,monospace';ctx.fillStyle=port.label==='+'?C.orange:C.blue;ctx.textAlign='center';ctx.fillText(port.label==='+'?'+':'−',q.x,q.y-10);}const q=projection([p.x,p.y,48]);ctx.font='11px ui-monospace,monospace';ctx.textAlign='center';ctx.fillStyle=labResult?.power?.supplies.some(s=>s.id===p.id)?C.orange:C.dim;ctx.fillText(labResult?.power?.supplies.some(s=>s.id===p.id)?'CONNECTED':'WIRE + AND −',q.x,q.y-11);}};
const supplyReadings=updateReadings;updateReadings=()=>{supplyReadings();const r=labResult;if(r&&!r.power.ready){setText('#cw-status-text','UNPOWERED · CONNECT SUPPLY + AND −');$('#cw-power span').textContent='Check power';}else if(!power)$('#cw-power span').textContent='Power on';};
const supplyInspector=renderInspector;renderInspector=()=>{supplyInspector();const container=$('#cw-inspector-content'),r=labResult;if(panel==='controls'||!parts.length||selectedPart()?.type==='supply'){container.insertAdjacentHTML('afterbegin',`<div class="cw-supply-state" role="status"><strong>${r?.power.ready?'SUPPLY CONNECTED':'POWER CONNECTION REQUIRED'}</strong><span>${r?.power.ready?'Feed each IC’s VCC and GND from the powered rails.':escapeHTML(r?.power.issues[0]?.message||'Connect supply + and − before running.')}</span></div>`);if(!parts.some(p=>p.type==='supply')){container.insertAdjacentHTML('beforeend','<button type="button" id="cw-add-bench-supply" class="outline cursor-interaction">Add power supply</button>');$('#cw-add-bench-supply').addEventListener('click',()=>{const b=boards[0],f=boardProfile(b);checkpoint('Add power supply');creatorPlace({...defaultPart('supply',b.x-f.halfX-80,b.y-80),id:'PS1',value:5});selected='PS1';renderAll();creatorFitCamera();save();});}}
  if(selectedPart()?.type==='supply'){const p=selectedPart();container.insertAdjacentHTML('beforeend',`<button type="button" id="cw-supply-enable" class="outline cursor-interaction">${p.enabled===false?'Enable output':'Disable output'}</button>`);$('#cw-supply-enable').addEventListener('click',()=>{checkpoint('Toggle supply output');p.enabled=p.enabled===false;creatorInputChanged();});}
};
creatorBlank=(type='full',title='My circuit')=>{checkpoint('New blank circuit');power=false;cancelAnimationFrame(raf);raf=0;parts=[];wires=[];notes=[];boards=[{type,x:0,y:0,railMode:'continuous'}];project='custom';labTitle=title;selected='PS1';activeTool='wire';panel='properties';camera={yaw:-.31,elevation:.81,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorPlace({...defaultPart('supply',-boardProfile(boards[0]).halfX-80,-80),id:'PS1',value:5});creatorReset();closeOverlay();renderAll();creatorFitCamera();save();};
function creatorLongPowerLesson(){power=false;parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];creatorPlace({...defaultPart('supply',-boardProfile(boards[0]).halfX-80,-80),id:'PS1',value:5});creatorPlace({...defaultPart('resistor',-48,42),id:'R1',value:330});creatorPlace({...defaultPart('led',96,42),id:'D1'});creatorAutoJoin('R1','1','UP+');creatorAutoJoin('R1','2','D1','A');creatorAutoJoin('D1','K','UP-');project='custom';labTitle='Supply-first circuit';selected='PS1';labScope={part:'D1',pin:'A'};activeTool='wire';panel='properties';camera={yaw:-.31,elevation:.81,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();renderAll();creatorFitCamera();}
initializeCreator=()=>{creatorLongPowerLesson();hydrate(circuitStore?.widgetState);renderAll();creatorFitCamera();};
const supplyWiringIssues=creatorWiringIssues;creatorWiringIssues=()=>{const issues=supplyWiringIssues();for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++)if(bodyEnvelopesOverlap(physicalBody(parts[i]),physicalBody(parts[j])))issues.push({level:'error',part:parts[i].id+' / '+parts[j].id,message:'Component bodies overlap. Move them to separate free holes.'});return issues;};

function creatorExactHole(h){if(!h)return null;const key=holeKey(h.x,h.y);if(occupiedHoles().has(key)||wires.some(w=>['a','b'].some(side=>!w[side+'Port']&&w[side]&&holeKey(w[side][0],w[side][1])===key)))return null;return{point:[h.x,h.y,BB.tipZ],hole:h};}
const factoryResolveTarget=creatorResolveTarget;creatorResolveTarget=(text,exact=false)=>{if(!exact)return factoryResolveTarget(text);text=text.trim();const port=text.match(/^([A-Za-z][A-Za-z0-9_]*)[.:](.+)$/);if(port){const p=parts.find(p=>p.id.toUpperCase()===port[1].toUpperCase()),terminal=p&&externalPorts(p).find(q=>q.label.toUpperCase()===port[2].toUpperCase());return terminal?{point:terminal.point,port:{part:p.id,pin:terminal.label}}:null;}
  const match=text.match(/^(?:(\d+):)?(?:([A-J])(\d+)|(UP|LOW)([+-])\s*(\d+))$/i);if(!match)return null;const board=match[1]?Number(match[1])-1:0,label=match[2]?match[2].toUpperCase()+Number(match[3]):match[4].toUpperCase()+match[5]+' '+Number(match[6]);return creatorExactHole(allBoardHoles().find(h=>h.board===board&&h.label===label));
};
function creatorUserStart(p,pin){return externalPorts(p).length?creatorEndpoint(p,pin):creatorResolveTarget($('#cw-connect-start-hole')?.value||'',true);}
const exactConnect=creatorConnect;creatorConnect=(a,b)=>{const validate=e=>{if(!e)return null;if(e.port){const p=parts.find(p=>p.id===e.port.part),port=p&&externalPorts(p).find(q=>q.label===e.port.pin);return port?{point:port.point,port:e.port}:null;}const h=allBoardHoles().find(h=>holeKey(h.x,h.y)===holeKey(e.point[0],e.point[1]));return creatorExactHole(h);};const start=validate(a),end=validate(b);if(!start||!end){toast('That exact hole is occupied or unavailable. No other hole was selected.');wireStart=null;drawWorld();return false;}return exactConnect(start,end);};
creatorWireClick=e=>{let best=null;const offer=endpoint=>{const q=projection(endpoint.point),distance=Math.hypot(q.x-e.offsetX,q.y-e.offsetY);if(!best||distance<best.distance)best={...endpoint,distance};};for(const h of allBoardHoles())offer({point:[h.x,h.y,h.z],hole:h});for(const p of parts)for(const port of externalPorts(p))offer({point:port.point,port:{part:p.id,pin:port.label}});if(!best||best.distance>18){toast('Select the exact hole or instrument terminal.');return;}const endpoint=best.hole?creatorExactHole(best.hole):best;if(!endpoint){toast(best.hole.label+' is occupied. Choose another hole.');return;}if(!wireStart){wireStart={x:endpoint.point[0],y:endpoint.point[1],z:endpoint.point[2],endpoint};toast((endpoint.hole?.label||endpoint.port.part+'.'+endpoint.port.pin)+' selected. Choose the destination.');drawWorld();}else creatorConnect(wireStart.endpoint,endpoint);};
function solidWirePath(wire,xray=layers.xray){const plane=BB.surface+BB.leadDiameter*.55,ends={};for(const side of['a','b']){const raw=wireEndpoint(wire,side);if(!raw)return[];const ref=wire[side+'Port'];if(ref){const p=parts.find(p=>p.id===ref.part);const offset=p?.type==='servo'?[-14,0]:[0,p?.type==='logicinput'?14:18],a=(p?.r||0)*Math.PI/180,exit=[raw[0]+offset[0]*Math.cos(a)-offset[1]*Math.sin(a),raw[1]+offset[0]*Math.sin(a)+offset[1]*Math.cos(a),raw[2]];ends[side]={raw,exit,flat:[exit[0],exit[1],plane]};}else ends[side]={raw:xray?raw:[raw[0],raw[1],BB.surface+.05],exit:null,flat:[raw[0],raw[1],plane]};}
  const a=ends.a,b=ends.b,corner=wire.bend==='yx'?[a.flat[0],b.flat[1],plane]:[b.flat[0],a.flat[1],plane],route=[a.raw,...(a.exit?[a.exit]:[]),a.flat,corner,b.flat,...(b.exit?[b.exit]:[]),b.raw],result=[];for(const p of route)if(!result.length||Math.hypot(...p.map((v,i)=>v-result.at(-1)[i]))>.00001)result.push(p);return result;
}
function solidWireWidth(wire){const a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b');if(!a||!b)return.1;return Math.max(.1,BB.leadDiameter*projection([(a[0]+b[0])/2,(a[1]+b[1])/2,BB.surface]).k);}
const solidInspector=renderInspector;renderInspector=()=>{solidInspector();const p=selectedPart(),container=$('#cw-inspector-content');if(panel==='properties'&&p&&footprint(p).length&&$('#cw-connect-pin')){const field=$('#cw-connect-pin').closest?.('.cw-field');if(field){field.hidden=true;field.insertAdjacentHTML('afterend','<label class="cw-field">From exact hole<input id="cw-connect-start-hole" placeholder="Example: B12"></label>');}else container.insertAdjacentHTML('beforeend','<label class="cw-field">From exact hole<input id="cw-connect-start-hole" placeholder="Example: B12"></label>');}const target=$('#cw-connect-target');if(target)target.placeholder='B20, UP+ 5, or PS1.+';if(panel==='nets')for(const row of container.querySelectorAll('.cw-wire-row')){const remove=row.querySelector('[data-remove-wire]');if(!remove)continue;const index=Number(remove.dataset.removeWire);row.insertAdjacentHTML('beforeend',`<button type="button" class="cursor-interaction" data-wire-bend="${index}" aria-label="Change right-angle bend for wire ${index+1}">Bend</button>`);}for(const button of container.querySelectorAll('[data-wire-bend]'))button.addEventListener('click',()=>{checkpoint('Change solid-wire bend');const w=wires[Number(button.dataset.wireBend)];w.bend=w.bend==='yx'?'xy':'yx';renderAll();save();});};
function creatorStartTerminal(p,pin){const endpoint=creatorEndpoint(p,pin);if(!endpoint?.port)return;setTool('wire');wireStart={x:endpoint.point[0],y:endpoint.point[1],z:endpoint.point[2],endpoint};drawWorld();toast(p.id+'.'+pin+' selected. Choose the exact destination hole.');}
const terminalInspector=renderInspector;renderInspector=()=>{terminalInspector();const p=selectedPart(),container=$('#cw-inspector-content');if(panel!=='properties'||p?.type!=='supply')return;container.insertAdjacentHTML('afterbegin',`<div class="cw-row"><button type="button" data-start-supply="+" class="outline cursor-interaction">Wire +</button><button type="button" data-start-supply="-" class="outline cursor-interaction">Wire −</button></div>`);for(const button of container.querySelectorAll('[data-start-supply]'))button.addEventListener('click',()=>creatorStartTerminal(p,button.dataset.startSupply));};

const LIGHT_COLORS={amber:'#ffae52',red:'#ff5b4b',green:'#72f5ad',blue:'#79bfff',white:'#dceeff'};
function lightCurrent(p,channel='main'){if(!power||!layers.displays)return 0;const value=Number(labResult?.readings[p.id]?.channels?.[channel]||0);return Number.isFinite(value)?Math.max(0,value):0;}
function lightBrightness(current){return current>.0001?Math.min(1,Math.sqrt(current/.008)):0;}
function lightRGB(hex){return[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));}
function lightMix(hex,amount){const values=lightRGB(hex).map(v=>Math.round(v+(255-v)*amount));return'#'+values.map(v=>v.toString(16).padStart(2,'0')).join('');}
function lightRGBA(hex,alpha){return'rgba('+lightRGB(hex).join(',')+','+clamp(alpha,0,1)+')';}
function lightColor(p){if(p.type==='rgb'){const currents=['R','G','B'].map(c=>lightCurrent(p,c)),largest=Math.max(...currents);if(largest>.0001)return'#'+currents.map(v=>Math.round(55+200*Math.min(1,v/largest)).toString(16).padStart(2,'0')).join('');}return LIGHT_COLORS[p.lightColor]||LIGHT_COLORS.amber;}
function segmentPolygon(x1,y1,x2,y2,thickness=5.8){const horizontal=y1===y2,half=thickness/2;return horizontal?[[x1+half,y1-half],[x2-half,y1-half],[x2,y1],[x2-half,y1+half],[x1+half,y1+half],[x1,y1]]:[[x1-half,y1+half],[x1,y1],[x1+half,y1+half],[x1+half,y2-half],[x1,y2],[x1-half,y2-half]];}
led=(p,rgb=false)=>{const color=lightColor(p),current=rgb?Math.max(...['R','G','B'].map(c=>lightCurrent(p,c))):lightCurrent(p),brightness=lightBrightness(current),radius=5*BB.unitsPerMM/2,base=local(p,0,0,13),body=brightness?lightRGBA(color,.17+.4*brightness):C.top;
  cylinder(base[0],base[1],13,radius,12,body,brightness?lightMix(color,.2):C.ink,20);
  const rings=6,slices=20;for(let row=0;row<rings;row++)for(let col=0;col<slices;col++){const points=[];for(const [r,c]of[[row,col],[row,col+1],[row+1,col+1],[row+1,col]]){const phi=r/rings*Math.PI/2,a=c/slices*tau;points.push(local(p,radius*Math.cos(phi)*Math.cos(a),radius*Math.cos(phi)*Math.sin(a),25+radius*Math.sin(phi)));}face(points,brightness?lightRGBA(color,.22+.42*brightness*(.5+.5*row/rings)):C.top,brightness?lightRGBA(lightMix(color,.28),.4):C.line,.35);}
  circle3(...local(p,0,0,13),radius*1.04,brightness?lightMix(color,.35):C.dim,.7);
  if(brightness)sceneCommands.push({kind:'ledLight',part:p.id,point:local(p,0,0,29.5),radius:radius*.76,color,brightness,depth:projection(local(p,0,0,37)).depth+5});
};
seven=p=>{localBox(p,0,0,7,64,90,18,C.top);localBox(p,0,0,25.1,55,77,.2,C.bg);const definitions=[['a',-14,-30,14,-30],['b',18,-26,18,-4],['c',18,4,18,26],['d',-14,30,14,30],['e',-18,4,-18,26],['f',-18,-26,-18,-4],['g',-14,0,14,0]];
  const cells=definitions.map(([channel,...ends])=>({channel,brightness:lightBrightness(lightCurrent(p,channel)),points:segmentPolygon(...ends).map(q=>local(p,q[0],q[1],26.2))}));const decimal={channel:'dp',brightness:lightBrightness(lightCurrent(p,'dp')),points:Array.from({length:20},(_,i)=>local(p,23.5+2.5*Math.cos(i*tau/20),30+2.5*Math.sin(i*tau/20),26.2))};
  sceneCommands.push({kind:'segmentDisplay',part:p.id,color:lightColor(p),cells:[...cells,decimal],window:[[-27,-38],[27,-38],[27,38],[-27,38]].map(q=>local(p,q[0],q[1],26.1)),scale:projection(local(p,0,0,26.2)).k,depth:projection(local(p,0,0,26.2)).depth+3});
};
const unlitDrawCommand=drawCommand;drawCommand=o=>{if(o.kind!=='ledLight'&&o.kind!=='segmentDisplay'){unlitDrawCommand(o);return;}ctx.save();
  if(o.kind==='ledLight'){const q=projection(o.point),radius=Math.max(.5,o.radius*q.k),halo=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,radius*3.3);halo.addColorStop(0,lightRGBA(o.color,.4*o.brightness));halo.addColorStop(.35,lightRGBA(o.color,.21*o.brightness));halo.addColorStop(1,lightRGBA(o.color,0));ctx.fillStyle=halo;ctx.beginPath();ctx.arc(q.x,q.y,radius*3.3,0,tau);ctx.fill();const core=ctx.createRadialGradient(q.x-radius*.16,q.y-radius*.22,0,q.x,q.y,radius);core.addColorStop(0,lightRGBA(lightMix(o.color,.93),.85*o.brightness));core.addColorStop(.34,lightRGBA(lightMix(o.color,.55),.92*o.brightness));core.addColorStop(1,lightRGBA(o.color,0));ctx.fillStyle=core;ctx.beginPath();ctx.arc(q.x,q.y,radius,0,tau);ctx.fill();
  }else{const path=points=>{ctx.beginPath();points.map(projection).forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();};path(o.window);ctx.clip();for(const cell of o.cells){path(cell.points);ctx.shadowColor=cell.brightness?lightRGBA(o.color,.85*cell.brightness):'transparent';ctx.shadowBlur=cell.brightness?Math.max(2,12*o.scale)*cell.brightness:0;ctx.fillStyle=cell.brightness?lightRGBA(lightMix(o.color,.58),.28+.72*cell.brightness):'#132b40';ctx.fill();if(cell.brightness){ctx.shadowBlur=0;path(cell.points);ctx.strokeStyle=lightRGBA(lightMix(o.color,.86),.38+.36*cell.brightness);ctx.lineWidth=Math.max(.25,.45*o.scale);ctx.stroke();}}
  }ctx.restore();};
const lampInspector=renderInspector;renderInspector=()=>{lampInspector();const p=selectedPart(),container=$('#cw-inspector-content');if(panel!=='properties'||!p||!['led','seven'].includes(p.type))return;container.insertAdjacentHTML('beforeend',`<label class="cw-field">Light color<select id="cw-emission-color">${Object.keys(LIGHT_COLORS).map(name=>`<option value="${name}"${(p.lightColor||'amber')===name?' selected':''}>${name[0].toUpperCase()+name.slice(1)}</option>`).join('')}</select></label>`);$('#cw-emission-color').addEventListener('change',e=>{checkpoint('Change '+p.id+' light color');p.lightColor=e.target.value;renderAll();save();});};
function creatorDisplayLesson(record=true){if(record)checkpoint('Open LED and segment circuit');power=false;paused=false;cancelAnimationFrame(raf);raf=0;parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];creatorPlace({...defaultPart('supply',-boardProfile(boards[0]).halfX-80,-80),id:'PS1',value:5});creatorPlace({...defaultPart('resistor',-270,54),id:'R1',value:330});creatorPlace({...defaultPart('led',96,42),id:'D1',lightColor:'amber'});creatorPlace({...defaultPart('seven',240,0),id:'DS1',lightColor:'amber'});creatorAutoJoin('R1','1','UP+');creatorAutoJoin('R1','2','D1','A');creatorAutoJoin('D1','K','UP-');const rows=[[-180,-54],[-96,-54],[-12,-54],[72,-54],[-180,54],[-96,54],[-12,54]],pins=[7,6,4,2,1,9,10];rows.forEach(([x,y],i)=>{const id='RS'+(i+1);creatorPlace({...defaultPart('resistor',x,y),id,value:1000});creatorAutoJoin(id,'1','UP+');creatorAutoJoin(id,'2','DS1',pins[i]);});creatorAutoJoin('DS1','3','UP-');project='custom';labTitle='LED + seven-segment lights';selected='PS1';labScope={part:'D1',pin:'A'};activeTool='wire';panel='properties';camera={yaw:-.31,elevation:.81,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();if(record)save();}
const lampNewDialog=creatorNewDialog;creatorNewDialog=()=>{lampNewDialog();const buttons=$('#cw-utility-body .cw-export-buttons');if(!buttons)return;buttons.insertAdjacentHTML('beforeend','<button type="button" id="cw-create-display" class="outline cursor-interaction">LED + segment starter</button>');$('#cw-create-display').addEventListener('click',()=>creatorDisplayLesson());};
const lampInitialize=initializeCreator;initializeCreator=()=>{if(root.getAttribute('data-lighting-preview')==='true'){creatorDisplayLesson(false);hydrate(circuitStore?.widgetState);renderAll();if(!validStoredScene(circuitStore.widgetState?.privateContent))creatorFitCamera();}else lampInitialize();};

// Standalone page storage, help, keyboard camera controls and dialog focus.
// Circuit data stays in this browser. JSON export is the portable copy.
const STORAGE_KEY='ac.circuit-lab.project.v1';
const STORAGE_TEXT_LIMIT=2000000;
let storageTimer=0,storageFailure=false,dialogReturnFocus=null;
function storageStatus(text){const el=$('#cw-storage-status');if(el)el.textContent=text;}
function readStoredCircuit(){try{const text=localStorage.getItem(STORAGE_KEY);if(!text||text.length>STORAGE_TEXT_LIMIT)return null;const data=JSON.parse(text);return data.version===1?data.state:null;}catch{return null;}}
const circuitStore={widgetState:readStoredCircuit()};
const pageFitCamera=creatorFitCamera;
creatorFitCamera=()=>{pageFitCamera();if(W<600){camera.panX+=22;drawWorld();updateReadings();}};
const pageSetPower=setPower;
setPower=on=>{pageSetPower(on);if(on&&power){clearTimeout(toastTimer);$('#cw-toast').hidden=true;}};
function validStoredScene(p){
  if(!p||!names[p.project]||!Array.isArray(p.parts)||!Array.isArray(p.wires)||!Array.isArray(p.boards))return false;
  const ids=new Set();
  if(!p.parts.every(part=>{if(!part||typeof part.id!=='string'||part.id.length>64||ids.has(part.id)||!PARTS.some(type=>type.type===part.type)||!Number.isFinite(part.x)||!Number.isFinite(part.y)||Math.abs(part.x)>50000||Math.abs(part.y)>50000)return false;ids.add(part.id);return (part.r===undefined||Number.isFinite(part.r))&&(part.value===undefined||typeof part.value==='string'||Number.isFinite(part.value))&&(part.pins===undefined||Number.isInteger(part.pins)&&part.pins>=1&&part.pins<=64);}))return false;
  if(!p.boards.every(board=>board&&BOARDS.some(type=>type.type===board.type)&&Number.isFinite(board.x)&&Number.isFinite(board.y)&&Math.abs(board.x)<50000&&Math.abs(board.y)<50000))return false;
  if(!p.wires.every(wire=>wire&&['a','b'].every(side=>Array.isArray(wire[side])&&wire[side].length===3&&wire[side].every(v=>Number.isFinite(v)&&Math.abs(v)<50000)&&(!wire[side+'Port']||typeof wire[side+'Port'].part==='string'&&typeof wire[side+'Port'].pin==='string'))))return false;
  return !p.notes||Array.isArray(p.notes)&&p.notes.every(note=>note&&Number.isFinite(note.x)&&Number.isFinite(note.y)&&typeof note.text==='string'&&note.text.length<=1000);
}
function writeStoredCircuit(){
  clearTimeout(storageTimer);storageTimer=0;
  try{
    const privateContent={...snapshot(),camera:{...camera},layers:{...layers}};
    if(!validStoredScene(privateContent)){
      storageStatus('Circuit could not be saved');
      if(!storageFailure)toast('Correct the invalid part or connection before saving.');
      storageFailure=true;
      return;
    }
    const state={modelContent:{project,view,selected,activeTool},privateContent};
    const text=JSON.stringify({version:1,state});
    if(text.length>STORAGE_TEXT_LIMIT)throw Error('Project too large');
    localStorage.setItem(STORAGE_KEY,text);
    circuitStore.widgetState=state;
    storageFailure=false;
    storageStatus('Saved on this device');
  }
  catch{storageStatus('Export JSON to save');if(!storageFailure){storageFailure=true;toast('Browser saving is unavailable. Use Export → Project JSON to keep this circuit.');}}
}
save=()=>{storageStatus('Saving…');clearTimeout(storageTimer);storageTimer=setTimeout(writeStoredCircuit,250);};
hydrate=state=>{
  const p=state?.privateContent,m=state?.modelContent;
  if(!validStoredScene(p))return;
  power=false;paused=false;cancelAnimationFrame(raf);raf=0;
  restore(p);
  if(p.camera&&['yaw','elevation','zoom','panX','panY','cx','cy'].every(k=>Number.isFinite(p.camera[k])))camera={...p.camera,zoom:clamp(p.camera.zoom,.02,4),elevation:clamp(p.camera.elevation,.18,Math.PI/2)};
  if(p.layers)for(const key of Object.keys(layers))if(typeof p.layers[key]==='boolean')layers[key]=p.layers[key];
  if(m&&['build','schematic'].includes(m.view))view=m.view;
  if(m&&['orbit','select','wire','pan','note','board'].includes(m.activeTool))activeTool=m.activeTool;
  if(!parts.some(part=>part.id===selected))selected=parts[0]?.id||null;
  placing=null;wireStart=null;creatorReset();renderAll();storageStatus('Restored from this device');
};
// Exact contact entry is available alongside the pointer wire tool.
const pageInspector=renderInspector;
renderInspector=()=>{pageInspector();if(panel!=='nets')return;const container=$('#cw-inspector-content');container.insertAdjacentHTML('afterbegin','<details class="cw-details" open><summary>Connect exact contacts</summary><label class="cw-field">From hole or terminal<input id="cw-wire-from" placeholder="A12 or PS1.+" autocomplete="off" spellcheck="false"></label><label class="cw-field">To hole or terminal<input id="cw-wire-to" placeholder="B20 or UP+ 10" autocomplete="off" spellcheck="false"></label><button type="button" id="cw-wire-connect" class="outline">Add solid wire</button><p class="cw-inspector-sub">Use a numbered rail contact. Occupied holes stay occupied.</p></details>');$('#cw-wire-connect').addEventListener('click',()=>creatorConnect(creatorResolveTarget($('#cw-wire-from').value,true),creatorResolveTarget($('#cw-wire-to').value,true)));};
function showCircuitHelp(){openUtility('CIRCUIT LAB / FIELD GUIDE','A circuit starts with a complete path.','Place parts, connect exact holes, then power the circuit.',`
  <div class="cw-help-layout">
    <section><h4>Your first circuit</h4><ol><li>Choose <strong>New circuit</strong> for a blank board or a starter.</li><li>Select the power supply. Choose <strong>Wire +</strong>, then a free numbered + rail hole. Connect <strong>Wire −</strong> to the − rail in the same way.</li><li>Use <strong>Add part</strong> to place components. The leads must fit free holes. DIP chips straddle the center channel.</li><li>Choose <strong>Wire</strong> and click the exact source and destination holes. An occupied hole is rejected. Use the Nets panel to type contact names such as <strong>A12</strong> or <strong>UP+ 10</strong>.</li><li>Select <strong>Power on</strong>. An LED needs forward current through a resistor and a return path. Every display segment needs its own current-limiting resistor.</li><li>Use <strong>Verify</strong> for connection checks and truth tables. Export a project JSON file to keep a portable copy.</li></ol></section>
    <section><h4>Inside the breadboard</h4><p>The five holes A–E of each numbered column share a metal clip. The five holes F–J form a separate clip. The center channel keeps the two sides apart. Adjacent numbered columns are separate.</p><p>Long + and − rails run along the board. Each rail is separate from the other rails and the terminal area. Select a board in the inspector to choose continuous or split rails; a split rail needs a bridge at its break.</p><p><strong>X-ray</strong> reveals the clips. <strong>Nets</strong> highlights connected holes. The 2.54 mm pitch and component footprints determine where each lead can seat.</p><h4>Camera and editing</h4><p>Drag to orbit; Shift-drag to pan; scroll or pinch to zoom. Top, 3D and Fit reset the view. With the canvas focused, use arrow keys to orbit, Shift-arrows to pan, + / − to zoom, and Home to fit. V selects, W wires, R rotates, and Delete removes the selected item. Right-click a wire, component, board or note to open its Delete action. Ctrl / ⌘ Z undoes. Move breadboards carries a board, its seated components and attached wire tips together. Drag the board in that tool, or use arrow keys for one 2.54 mm pitch and Shift-arrows for five. Escape cancels a drag.</p><h4>Model coverage</h4><p>185 catalog ICs have active logic or timer models. Other devices are marked Reference only. Analog behavior uses educational approximations. Verify reports unsupported models instead of passing them.</p></section>
  </div>`);}
$('#cw-help').addEventListener('click',showCircuitHelp);
const pageOpenOverlay=openOverlay,pageCloseOverlay=closeOverlay;
closeOverlay=()=>{const focus=dialogReturnFocus;dialogReturnFocus=null;for(const child of root.children)child.inert=false;pageCloseOverlay();if(focus?.isConnected)focus.focus({preventScroll:true});};
openOverlay=id=>{const focus=document.activeElement;pageOpenOverlay(id);dialogReturnFocus=focus;const overlay=$(id);for(const child of root.children)child.inert=child!==overlay;overlay.querySelector('input:not([type=file]),button')?.focus({preventScroll:true});};
// Close buttons were bound before the standalone focus wrapper was installed.
// Capture them so every close path also releases the background controls.
root.addEventListener('click',event=>{if(!event.target.closest('[data-close-overlay]'))return;event.preventDefault();event.stopPropagation();closeOverlay();},{capture:true});
root.addEventListener('keydown',event=>{
  const overlay=$('.cw-overlay:not([hidden])');
  if(overlay&&event.key==='Tab'){const focusable=Array.from(overlay.querySelectorAll('button:not([disabled]),input:not([hidden]),select,a[href],textarea,[tabindex="0"]')).filter(el=>el.getClientRects().length);const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}return;}
  if(event.target!==canvas)return;
  const key=event.key;
  if(key.startsWith('Arrow')){event.preventDefault();if(event.shiftKey){camera.panX+=(key==='ArrowLeft'?-20:key==='ArrowRight'?20:0);camera.panY+=(key==='ArrowUp'?-20:key==='ArrowDown'?20:0);}else{camera.yaw+=(key==='ArrowLeft'?-.08:key==='ArrowRight'?.08:0);camera.elevation=clamp(camera.elevation+(key==='ArrowUp'?.06:key==='ArrowDown'?-.06:0),.18,Math.PI/2);}}
  else if(key==='+'||key==='='||key==='-'){event.preventDefault();camera.zoom=clamp(camera.zoom*(key==='-'?.9:1.1),.02,4);}
  else if(key==='Home'){event.preventDefault();creatorFitCamera();}
  else return;
  updateReadings();drawWorld();save();
});
canvas.addEventListener('pointerdown',()=>canvas.focus({preventScroll:true}),{capture:true});
window.addEventListener('pagehide',()=>{writeStoredCircuit();cancelAnimationFrame(raf);raf=0;});
window.addEventListener('pageshow',()=>{if(power&&!paused)startLoop();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&storageTimer)writeStoredCircuit();});

const unoControllerMetadata={kind:'uno',vcc:'5V',gnd:'GND',reset:'RESET',min:4.5,max:5.5,gpio:Object.fromEntries(Array.from({length:20},(_,i)=>{const n=i<14?'D'+i:'A'+(i-14);return[n,n];}))};
const nanoPinNames=['D1 / TX','D0 / RX','RESET','GND','D2','D3','D4','D5','D6','D7','D8','D9','D10','D11','D12','D13','3V3','AREF','A0','A1','A2','A3','A4 / SDA','A5 / SCL','A6','A7','5V','RESET','GND','VIN'];
const nanoControllerMetadata={...unoControllerMetadata,kind:'nano',sense:{A6:'A6',A7:'A7'}};
const nanoIdleHex=':02000000FFCF30\n:00000001FF';
const megaControllerMetadata={...unoControllerMetadata,kind:'mega',gpio:Object.fromEntries(Array.from({length:70},(_,i)=>{const n=i<54?'D'+i:'A'+(i-54);return[n,n];}))};
function isAVRArduinoBoard(p){return ['uno','nano','mega'].includes(p.type);}
function controllerMetadata(p){return p.type==='uno'?unoControllerMetadata:p.type==='nano'?nanoControllerMetadata:p.type==='mega'?megaControllerMetadata:globalThis.CircuitDevices?.get(p.type)?.controller;}
function isCircuitController(p){return!!controllerMetadata(p);}
function forgetControllerRuntime(id){const entry=unoRuntimes.get(id);entry?.runtime?.dispose?.();unoRuntimes.delete(id);}
function clearControllerRuntimes(){for(const id of unoRuntimes.keys())forgetControllerRuntime(id);}
function controllerConnectionFeatures(scene,p){const meta=controllerMetadata(p),used=new Set(scene.parts.filter(other=>other.id!==p.id).flatMap(other=>Object.values(other.nodes)));return{pins:Object.entries(meta.gpio).filter(([pin])=>used.has(p.nodes[pin])).map(([,name])=>Number(name.replace(/\D/g,''))),i2c:scene.parts.some(other=>!!globalThis.CircuitDevices?.get(other.type)?.i2c),spi:scene.parts.some(other=>!!globalThis.CircuitDevices?.get(other.type)?.spi),precise:scene.parts.some(other=>['dht22','ds18b20','hcsr04','irreceiver'].includes(other.type))};}
function controllerRuntimeKey(p){return isAVRArduinoBoard(p)?p.type+'|'+(p.firmwareHex||(p.type==='uno'?globalThis.CircuitAVR.defaultFirmware.hex:nanoIdleHex))+'|'+JSON.stringify(p.trafficSeconds||[15,15,3]):p.type+'|'+(p.firmwareHex||p.firmwareRef?.hash||'example')+'|'+JSON.stringify([p.div8??1,p.resetDisabled??0,p.i2cSDA,p.i2cSCL,p.spiCS,p.spiCLK,p.spiMOSI,p.spiMISO,p.spiMode]);}
function createControllerRuntime(p){if(isAVRArduinoBoard(p))return new globalThis.CircuitAVR.UnoRuntime(p.firmwareHex||(p.type==='uno'?globalThis.CircuitAVR.defaultFirmware.hex:nanoIdleHex),p.trafficSeconds||[15,15,3],p.type);if(!globalThis.CircuitProcessors?.ready(p.type)&&typeof document!=='undefined'&&(typeof Worker==='undefined'||root.dataset.simulation==='main'))Promise.all([globalThis.CircuitProcessors?.ensure(p.type),globalThis.CircuitProcessors?.hydrate([p])]).then(()=>{forgetControllerRuntime(p.id);creatorRefresh(true);}).catch(()=>{});const physical=p.physical||(typeof componentPhysicalState==='function'?componentPhysicalState(p):undefined);return globalThis.CircuitProcessors.create(physical&&!p.physical?{...p,physical}:p);}
function controllerRuntimeState(p){if(!isAVRArduinoBoard(p)&&typeof document!=='undefined'&&root.dataset.simulation==='worker')return null;try{return unoRuntimeFor(p).runtime;}catch{return null;}}
function controllerTime(runtime){return Number.isFinite(runtime.timeSeconds)?runtime.timeSeconds:(runtime.cpu.cycles-runtime.bootCycles)/16000000;}
function controllerPowered(p,result){const m=controllerMetadata(p),r=result?.readings[p.id];if(!m||!r)return false;const v=r.pins[m.vcc]?.voltage,g=r.pins[m.gnd]?.voltage;return v!==null&&g!==null&&Number.isFinite(v)&&Number.isFinite(g)&&v-g>=m.min&&v-g<=m.max&&!!result.power.allowsDevice(p.nodes?.[m.vcc]??r.pins[m.vcc]?.node,p.nodes?.[m.gnd]??r.pins[m.gnd]?.node);}
function controllerReset(p,result){const m=controllerMetadata(p),pin=typeof m.reset==='function'?m.reset(p):m.reset;if(!pin)return false;const r=result.readings[p.id],g=r.pins[m.gnd]?.voltage||0,supply=(r.pins[m.vcc]?.voltage||0)-g;return(r.pins[pin]?.voltage??(g+supply))-g<supply*.3;}
function feedControllerInputs(runtime,p,result){
  const m=controllerMetadata(p),r=result?.readings[p.id];
  if(!r)return;
  const g=r.pins[m.gnd]?.voltage||0,supply=(r.pins[m.vcc]?.voltage||0)-g;
  const values=Object.fromEntries(Object.entries({...m.gpio,...m.sense}).map(([pin,name])=>[name,r.pins[pin]?.voltage==null?null:r.pins[pin].voltage-g]));
  runtime.setInputs(values,supply);
  if(p.type==='nano')runtime.setAnalogOnlyInputs(values,supply);
}
function controllerBusProxy(p,config){const m=controllerMetadata(p),n=p.nodes;return{id:p.id,type:p.type,nodes:{GND:n[m.gnd],'5V':n[m.vcc],A4:n[config.sda],A5:n[config.scl],D11:n[config.mosi],D12:n[config.miso],D13:n[config.sck]}};}

// Uno R3 through-hole board, millimetres converted to the shared 2.54 mm grid.
const UNO_MM=BB.unitsPerMM;
const unoHeaderPins=[...Array.from({length:8},(_,i)=>({label:'D'+i,x:29.21-i*2.54,y:-24.13})),...Array.from({length:6},(_,i)=>({label:'D'+(8+i),x:7.366-i*2.54,y:-24.13})),{label:'GND3',x:-7.874,y:-24.13},{label:'AREF',x:-10.414,y:-24.13},{label:'SDA',x:-12.954,y:-24.13},{label:'SCL',x:-15.494,y:-24.13},...['NC','IOREF','RESET','3V3','5V','GND','GND2','VIN'].map((label,i)=>({label,x:-6.35+i*2.54,y:24.13})),...Array.from({length:6},(_,i)=>({label:'A'+i,x:16.51+i*2.54,y:24.13}))];
const priorExternalPorts=externalPorts;externalPorts=p=>p.type==='uno'?unoHeaderPins.map(pin=>({label:pin.label,point:local(p,pin.x*UNO_MM,pin.y*UNO_MM,10.1*UNO_MM)})):priorExternalPorts(p);
EXTERNAL_PARTS.add('uno');PARTS.push({type:'uno',name:'Arduino Uno R3',category:'Controllers',icon:'circuit-board',description:'ATmega328P · real AVR firmware · 14 digital / 6 analog pins'});
const priorPhysicalBody=physicalBody;physicalBody=p=>p.type==='uno'?{x:p.x,y:p.y,w:(Math.abs((p.r||0)%180)===90?53.4:68.6)*UNO_MM,d:(Math.abs((p.r||0)%180)===90?68.6:53.4)*UNO_MM,z:0,top:13.2*UNO_MM}:priorPhysicalBody(p);
function unoBlueprint(p){
  const q=(x,y,z)=>local(p,x*UNO_MM,y*UNO_MM,z*UNO_MM),box=(x,y,z,w,d,h,fill=C.top,stroke=C.ink)=>localBox(p,x*UNO_MM,y*UNO_MM,z*UNO_MM,w*UNO_MM,d*UNO_MM,h*UNO_MM,fill,stroke);
  const outline=[[-34.3,-26.7],[32.5,-26.7],[32.5,-15],[34.3,-13.2],[34.3,13.2],[32.5,15],[32.5,26.7],[-34.3,26.7]];
  const pcbStart=sceneCommands.length;face(outline.map(([x,y])=>q(x,y,1.6)),'#0b2940',selected===p.id?C.orange:'#b6c9d4',1);face(outline.map(([x,y])=>q(x,y,0)),C.side,C.line,.6);for(let i=0;i<outline.length;i++)line([q(...outline[i],0),q(...outline[i],1.6)],C.line,.6);
  const pcbDepth=Math.min(...outline.map(([x,y])=>projection(q(x,y,0)).depth))-1;for(let i=pcbStart;i<sceneCommands.length;i++)sceneCommands[i].depth=pcbDepth+i*.0001;
  for(const [x,y]of[[-20.3,-24.1],[31.8,-19.1],[31.8,8.9],[-19.1,24.1]]){circle3(...q(x,y,1.65),1.6*UNO_MM,'#bac9d0',1.2);circle3(...q(x,y,1.7),1.2*UNO_MM,C.void,1);}
  box(-33,-12,1.6,14,12,11.5,'#142c40','#bdcbd0');box(-39.9,-12,2.5,.3,9.5,8,C.side,C.dim);box(-40.1,-12,3.7,.2,6.8,5,C.void,C.dim);for(let i=0;i<4;i++)box(-40.2,-15+i*2,4,.3,.6,1,'#9ab0be',C.dim);
  box(-30,18,1.6,13,9,10,C.side,C.ink);face([q(-36.6,14,3),q(-36.6,22,3),q(-36.6,22,10.5),q(-36.6,14,10.5)],C.void,C.dim,.8);line([q(-37,18,6.7),q(-35.5,18,6.7)],C.ink,2);
  box(-28,-23,1.6,6,6,2.5,C.side,C.dim);const reset=q(-28,-23,4.1);cylinder(reset[0],reset[1],reset[2],1.7*UNO_MM,1.1*UNO_MM,'#70453d','#d49b85',12);
  box(12.065,10.287,1.6,36,10,2.8,C.side,C.dim);box(12.065,10.287,4.4,34,7.1,3.3,C.side,'#bac9ce');for(let i=0;i<14;i++)for(const y of[6.477,14.097])box(-4.445+i*2.54,y,3.9,.55,1.6,.5,'#7893a5',C.dim);text3('ATMEGA328P',q(12.065,10.287,7.8),C.ink,9);circle3(...q(-2.445,12.087,7.9),1.4,C.orange,.7);
  box(-14.351,-8.001,1.6,7,7,1.1,C.side,C.dim);for(let i=0;i<8;i++)for(const y of[-12.001,-4.001])box(-17.351+i*.85,y,1.8,.35,1.2,.25,C.dim,C.line);text3('16U2',q(-14.351,-8.001,2.85),C.dim,7);
  box(-16,3,1.6,10,4,1.4,C.top,C.ink);line([q(-20,3,3.1),q(-12,3,3.1)],C.dim,.7);
  for(const [x,y]of[[-24,16],[-18,16]]){const pt=q(x,y,1.6);cylinder(pt[0],pt[1],pt[2],2.5*UNO_MM,6.5*UNO_MM,C.top,C.ink,16);circle3(...q(x,y,8.2),1.8*UNO_MM,C.dim,.7);}
  for(const pin of unoHeaderPins){box(pin.x,pin.y,1.6,2.54,3,8.5,C.side,C.dim);box(pin.x,pin.y,10.12,.76,.76,.03,C.void,C.dim);if(layers.labels){const label=pin.label.startsWith('GND')?'GND':pin.label;const y=pin.y<0?pin.y+4.2:pin.y-4.2;const point=q(pin.x,y,1.8),direction=q(pin.x,y+1,1.8);sceneCommands.push({kind:'unoPinLabel',text:label,point,direction,align:pin.y<0?'left':'right',depth:projection(point).depth+2});}}
  for(const x of[23,25.54,28.08])for(const y of[14,16.54])box(x,y,1.6,1.4,1.4,6,C.side,C.dim);
  const on=(labResult?.readings[p.id]?.pins['5V']?.voltage??0)-(labResult?.readings[p.id]?.pins.GND?.voltage??0)>4.5;
  for(const [x,y,label]of[[-5,-8,'ON'],[-13,-15,'RX'],[-13,-11,'TX'],[-4,-19,'L']]){box(x,y,1.6,2.3,1.1,.4,label==='ON'&&power&&on?'#6ca889':C.top,C.dim);text3(label,q(x+3,y,1.9),C.dim,6);}
  for(const [a,b]of[[[-13,-8],[-5,-18]],[[-9,4],[15,-18]],[[10,4],[25,-18]],[[-8,17],[18,20]],[[-20,0],[-10,18]]])line([q(a[0],a[1],1.7),q(a[0],b[1],1.7),q(b[0],b[1],1.7)],'#274e68',.45);
  text3('ARDUINO',q(6,-7,1.8),C.ink,11);text3('UNO',q(21,-6,1.8),C.ink,20);text3('R3 / 16 MHz',q(6,0,1.8),C.dim,8);text3(p.id,q(-24,9,1.8),C.orange,9);
}

const unoGenericPart=genericPart;genericPart=p=>p.type==='uno'?unoBlueprint(p):unoGenericPart(p);

const unoPinDraw=drawCommand;drawCommand=command=>{if(command.kind!=='unoPinLabel')return unoPinDraw(command);const p=projection(command.point),q=projection(command.direction);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(q.y-p.y,q.x-p.x));ctx.font='400 6px ui-monospace,Consolas,monospace';ctx.textAlign=command.align;ctx.textBaseline='middle';ctx.fillStyle=C.ink;ctx.fillText(command.text,0,0);ctx.restore();};

// Firmware peripherals use the actual wired bus nets and powered slave models.
function peripheralLink(scene,controller,engine,resultAt,changed=()=>{},offset=()=>0){
  let selected=[];const api=globalThis.CircuitDevices;
  const result=()=>resultAt(),voltage=node=>result()?.reachable?.has(node)?result().voltages[node]:null;
  // A transistor level shifter preserves separate DC nets. Only the serial
  // transaction route crosses it; the nodal solver still computes both rails.
  const connected=(from,to,kind)=>{if(from===undefined||to===undefined)return false;if(from===to)return true;const seen=new Set([from]),queue=[from];for(let i=0;i<queue.length;i++)for(const p of scene.parts){const m=api?.get(p.type);if(!p.protocol?.bridgeReady)continue;const pairs=kind==='i2c'?m?.i2cBridge:m?.digitalBridge?.(p);for(const[a,b,both=true]of pairs||[]){const x=p.nodes[a],y=p.nodes[b],node=queue[i]===x?y:both&&queue[i]===y?x:undefined;if(node===to)return true;if(node!==undefined&&!seen.has(node)){seen.add(node);queue.push(node);}}}return false;};
  const eligible=p=>{const m=api?.get(p.type),bus=m?.i2c;if(!bus)return false;const vcc=typeof bus.vcc==='function'?bus.vcc(p):bus.vcc,v=voltage(p.nodes[vcc]),g=voltage(p.nodes[bus.gnd]),masterG=voltage(controller.nodes.GND);return v!==null&&g!==null&&masterG!==null&&Math.abs(g-masterG)<.1&&v-g>=bus.min&&v-g<=bus.max&&(!result().power.required||result().power.allowsDevice(p.nodes[vcc],p.nodes[bus.gnd]))&&connected(controller.nodes.A4,p.nodes[bus.sda],'i2c')&&connected(controller.nodes.A5,p.nodes[bus.scl],'i2c')&&[bus.sda,bus.scl].every(pin=>voltage(p.nodes[pin])!==null&&voltage(p.nodes[pin])-g>=(v-g)*.6);};
  const idle=()=>{const g=voltage(controller.nodes.GND),supply=voltage(controller.nodes['5V']);return g!==null&&supply!==null&&[controller.nodes.A4,controller.nodes.A5].every(n=>voltage(n)!==null&&voltage(n)-g>=(supply-g)*.6);};
  const end=time=>{for(const p of selected)api.get(p.type).i2c.stop?.(p,p.protocol,(time||0)+offset());selected=[];};
  return{
    start(){selected=[];},stop(time){end(time);changed(false);},
    address(address,write,time){api?.bindProtocols?.(scene,engine);selected=idle()?scene.parts.filter(p=>eligible(p)&&(api.get(p.type).i2c.address(p)===address||(address===0&&api.get(p.type).i2c.generalCall))):[];selected=selected.filter(p=>api.get(p.type).i2c.start?.(p,p.protocol,write,time+offset(),address===0)!==false);return selected.length>0;},
    write(byte,time){if(!selected.length)return false;let ack=true;for(const p of selected){ack=api.get(p.type).i2c.write(p,p.protocol,byte,time+offset())!==false&&ack;}changed(selected.some(p=>api.get(p.type).busOutputs));return ack;},
    read(ack,time){let value=255;for(const p of selected)value&=api.get(p.type).i2c.read?.(p,p.protocol,ack,time+offset())??255;if(selected.some(p=>api.get(p.type).busOutputs))changed(true);return value;},
    spi(byte,time,settings={mode:0,lsbFirst:false}){
      api?.bindProtocols?.(scene,engine);let value=255,outputs=false;
      const streams=[{node:controller.nodes.D11,byte}],used=new Set();
      for(let at=0;at<streams.length&&at<=scene.parts.length;at++)for(const p of scene.parts){
        const m=api?.get(p.type),b=m?.spi;if(!b||used.has(p.id)||!connected(streams[at].node,p.nodes[b.mosi],'digital')||!connected(controller.nodes.D13,p.nodes[b.sck],'digital'))continue;
        const v=voltage(p.nodes[b.vcc]),g=voltage(p.nodes[b.gnd]),mg=voltage(controller.nodes.GND),cs=voltage(p.nodes[b.cs]);
        if(v===null||g===null||mg===null||cs===null||Math.abs(g-mg)>.1||v-g<b.min||v-g>b.max||!b.alwaysClock&&cs-g>(v-g)*.3)continue;
        if(result().power.required&&!result().power.allowsDevice(p.nodes[b.vcc],p.nodes[b.gnd]))continue;
        if(!(b.modes||[0]).includes(settings.mode)||settings.lsbFirst){p.protocol.busError='This SPI device requires MSB-first data in mode '+(b.modes||[0]).join(' or ')+'.';continue;}
        const max=typeof b.maxFrequency==='function'?b.maxFrequency(p):b.maxFrequency;
        if(max&&settings.frequency>max){p.protocol.busError='SPI clock exceeds the modeled device limit of '+(max/1e6).toFixed(2)+' MHz.';continue;}
        p.protocol.busError='';used.add(p.id);
        const received=b.transfer(p,p.protocol,streams[at].byte,time+offset(),settings)??255;p.protocol.spiBit=received&1;
        if(b.miso&&connected(p.nodes[b.miso],controller.nodes.D12,'digital'))value&=received;
        if(b.chainOut)streams.push({node:p.nodes[b.chainOut],byte:received});outputs||=!!m.busOutputs;
      }
      changed(outputs);return value;
    }
  };
}

// Real ATmega328P execution is connected to the same nodal circuit as every LED.
const unoRuntimes=new Map();
function unoRuntimeFor(p){let entry=unoRuntimes.get(p.id);const key=controllerRuntimeKey(p);if(!entry||entry.key!==key){if(entry)forgetControllerRuntime(p.id);entry={key,runtime:createControllerRuntime(p),offset:simTime,powered:false,error:null};unoRuntimes.set(p.id,entry);}return entry;}
function unoPowered(p,result=labResult){const r=result?.readings[p.id];return !!result?.power?.allowsDevice?.(p.nodes?.['5V'],p.nodes?.GND)||!!(r?.pins['5V']?.voltage!==null&&r?.pins.GND?.voltage!==null&&(r?.pins['5V']?.voltage-r?.pins.GND?.voltage)>=4.5&&(r?.pins['5V']?.voltage-r?.pins.GND?.voltage)<=5.5);}
function unoCircuitDrives(p){try{const entry=unoRuntimeFor(p);return entry.resetActive?{}:entry.runtime.drives;}catch{return{};}}
const unoCreatorGraph=creatorGraph;creatorGraph=()=>{const graph=unoCreatorGraph();for(const p of parts.filter(p=>p.type==='uno'))for(const pins of[['GND','GND2','GND3'],['5V','IOREF'],['A4','SDA'],['A5','SCL']])for(const pin of pins.slice(1))graph.join('port:'+p.id+':'+pins[0],'port:'+p.id+':'+pin);return graph;};electricalGroups=creatorGraph;
const nanoCreatorGraph=creatorGraph;
creatorGraph=()=>{
  const graph=nanoCreatorGraph();
  for(const part of parts.filter(p=>p.type==='nano')){
    const pins=new Map(worldContacts(part).map(pin=>[pin.label,graph.at.get(holeKey(pin.point[0],pin.point[1]))?.group]));
    for(const [a,b] of [['3','28'],['4','29']])if(pins.get(a)&&pins.get(b))graph.join(pins.get(a),pins.get(b));
  }
  return graph;
};
electricalGroups=creatorGraph;
const unoReset=creatorReset;creatorReset=()=>{clearControllerRuntimes();unoReset();};
const unoAdvance=creatorAdvance;creatorAdvance=elapsed=>{
  const controllers=parts.filter(isCircuitController);if(!controllers.length)return unoAdvance(elapsed);
  creatorRefresh();for(const p of controllers)if(!controllerPowered(p,labResult))forgetControllerRuntime(p.id);if(!labResult?.power.ready)return;
  const scene=creatorScene(),start=simTime,end=start+Math.max(0,Math.min(2,elapsed)),hasAnalog=parts.some(p=>['ceramic','electrolytic','transistor','crystal','generator','oscillator','servo'].includes(p.type)||p.code==='555'||globalThis.CircuitDevices?.isTransient(p));let solvedAt=start,events=0,peripheralDirty=false;const resolution=Math.min(.05,...parts.map(p=>['ceramic','electrolytic','transistor','crystal','generator','oscillator','servo'].includes(p.type)||p.code==='555'?.002:globalThis.CircuitDevices?.get(p.type)?.resolution||.05));
  const feedInputs=()=>{for(const p of scene.parts.filter(isCircuitController)){const entry=unoRuntimes.get(p.id);if(entry)feedControllerInputs(entry.runtime,p,labResult);}};
  const solveAt=time=>{simTime=time;labResult=labSimulator.solve(scene,Math.max(0,time-solvedAt),time);solvedAt=time;creatorSample();feedInputs();for(const p of controllers){const entry=unoRuntimes.get(p.id);if(entry)scheduleDeviceEvent(entry);}};
  const scheduleDeviceEvent=entry=>entry.runtime.setCircuitEvent?.((globalThis.CircuitDevices?.nextEventTime(scene,simTime)??Infinity)-entry.offset,time=>{if(++events>(globalThis.CircuitDevices?.eventBudget?.(scene,1200)??1200))throw Error('Component pulse activity exceeds this interactive event budget.');solveAt(Math.max(solvedAt,Math.min(end,entry.offset+time)));});
  try{for(const source of scene.parts.filter(isCircuitController)){const original=parts.find(p=>p.id===source.id),entry=unoRuntimeFor(original),ready=controllerPowered(source,labResult);
      if(!ready){if(entry.powered){forgetControllerRuntime(source.id);creatorRefresh(true);}continue;}
      const reset=controllerReset(source,labResult);
      if(reset){if(!entry.resetActive){entry.resetActive=true;solveAt(start);}continue;}
      if(entry.resetActive){entry.runtime=createControllerRuntime(original);entry.resetActive=false;entry.powered=false;entry.busKey='';}
      if(!entry.powered){entry.powered=true;entry.offset=start;solveAt(start);}
      feedControllerInputs(entry.runtime,source,labResult);
      if(entry.busKey!==labSignature){const factory=config=>peripheralLink(scene,config?controllerBusProxy(source,config):source,labSimulator,()=>labResult,needsSolve=>{peripheralDirty=true;if(needsSolve)solveAt(Math.max(solvedAt,Math.min(end,entry.offset+controllerTime(entry.runtime))));},()=>entry.offset);factory.features=controllerConnectionFeatures(scene,source);if(entry.runtime.bindBuses){entry.runtime.bindBuses(factory);entry.bus=true;}else{entry.bus=factory();entry.runtime.bus=entry.bus;}entry.busKey=labSignature;}
      scheduleDeviceEvent(entry);const runTo=target=>entry.runtime.advanceTo(target-entry.offset,time=>{if(++events>400)throw Error('GPIO activity exceeds this circuit’s interactive event budget. Reduce the program clock or waveform frequency.');solveAt(Math.max(solvedAt,Math.min(end,entry.offset+time)));});
      if(hasAnalog){let cursor=start;while(cursor<end-1e-9){cursor=Math.min(end,cursor+resolution);runTo(cursor);solveAt(cursor);}}else runTo(end);
    }
    if(hasAnalog){while(solvedAt<end-1e-9)solveAt(Math.min(end,solvedAt+resolution));}
    if(peripheralDirty)solveAt(end);simTime=end;if(!events&&!hasAnalog)creatorSample();
  }catch(error){power=false;paused=true;cancelAnimationFrame(raf);raf=0;toast(error.message);setText('#cw-status-text','SIMULATION PAUSED · '+error.message);}
};
const unoSetPower=setPower;setPower=on=>{if(on&&!power&&parts.some(isCircuitController)){creatorReset();}unoSetPower(on);};
const unoFunction=creatorFunction;creatorFunction=p=>p.type==='uno'?'Arduino Uno R3: an ATmega328P executes Intel HEX firmware at 16 MHz. D0–D13 and A0–A5 are real GPIO/ADC pins. Outputs drive the wired circuit through a 25 Ω output model; internal pull-ups are 30 kΩ. Supply the 5V header with regulated 5 V and connect GND. RESET is active low; 3V3 supplies up to 50 mA. VIN and USB power switching are not modeled.':unoFunction(p);
const unoStatus=creatorStatus;creatorStatus=p=>p.type==='uno'?'ATmega328P firmware / GPIO / ADC model':unoStatus(p);
const unoTruth=creatorTruthCircuit;creatorTruthCircuit=()=>parts.some(p=>p.type==='uno')?{error:'Firmware has time and stored state. Inspect the Uno program and phase table; use pin readings and the scope to verify its connected outputs.'}:unoTruth();
const unoConnect=creatorConnect;creatorConnect=(a,b)=>{for(const endpoint of[a,b])if(endpoint?.port&&parts.find(p=>p.id===endpoint.port.part)?.type==='uno'&&wires.some(w=>['a','b'].some(side=>w[side+'Port']?.part===endpoint.port.part&&w[side+'Port']?.pin===endpoint.port.pin))){toast('That Uno header socket is occupied. Use a breadboard strip to branch the connection.');return false;}return unoConnect(a,b);};
const unoInspector=renderInspector;renderInspector=()=>{unoInspector();const p=selectedPart();if(p?.type!=='uno'||panel!=='properties')return;const body=$('#cw-inspector-content');body.insertAdjacentHTML('beforeend','<button type="button" id="cw-uno-program" class="outline">Program & pin map</button><button type="button" id="cw-uno-reset" class="outline">Reset Uno</button>');$('#cw-uno-program').addEventListener('click',()=>openUnoProgram(p));$('#cw-uno-reset').addEventListener('click',()=>{forgetControllerRuntime(p.id);creatorReset();creatorRefresh(true);renderAll();save();});};
function openUnoProgram(p){
  const durations=p.trafficSeconds||[15,15,3],example=!p.firmwareHex||p.firmwareHex===globalThis.CircuitAVR.defaultFirmware.hex;
  openUtility('ARDUINO UNO R3 / PROGRAM','A real program, real pin connections.','ATmega328P firmware runs locally at 16 MHz. Upload compiled Uno Intel HEX firmware, or configure the traffic example.',`<div class="cw-help-layout"><section><h4>${example?'Traffic program':'Custom firmware'}</h4>${example?'<p>Red → green → yellow → red. The two-digit countdown runs to 01, then changes phase. Only one signal is commanded on.</p><div class="cw-truth-wrap"><table class="cw-truth"><thead><tr><th>State</th><th>R / Y / G</th><th>Seconds</th><th>Next</th></tr></thead><tbody><tr><td>RED</td><td>1 / 0 / 0</td><td>'+durations[0]+'</td><td>GREEN</td></tr><tr><td>GREEN</td><td>0 / 0 / 1</td><td>'+durations[1]+'</td><td>YELLOW</td></tr><tr><td>YELLOW</td><td>0 / 1 / 0</td><td>'+durations[2]+'</td><td>RED</td></tr></tbody></table></div>':'<p>The uploaded program controls the pins. Its behavior is measured in the circuit; the traffic phase table applies only to the example firmware.</p>'}<p>D2–D5 feed the ones decoder’s A–D inputs. D6–D9 feed the tens decoder. D10 = red, D11 = yellow, D12 = green. Each LED and segment has its own resistor.</p><div class="cw-row">${['Red','Green','Yellow'].map((label,i)=>'<label class="cw-field">'+label+' seconds<input id="cw-phase-'+i+'" type="number" min="1" max="99" step="1" value="'+durations[i]+'"></label>').join('')}</div><button type="button" id="cw-traffic-configure" class="outline">Apply traffic example</button><div class="cw-export-buttons"><button type="button" id="cw-traffic-source" class="outline">Download firmware source</button><button type="button" id="cw-traffic-hex" class="outline">Download example HEX</button></div><p class="cw-inspector-sub">The durations are loaded into the example program’s SRAM at reset. The downloadable source keeps the default 15 / 15 / 3 second timings.</p></section><section><h4>Uno firmware</h4><label class="cw-field">Intel HEX<textarea id="cw-uno-hex" rows="9" maxlength="200000" spellcheck="false">${escapeHTML(p.firmwareHex||globalThis.CircuitAVR.defaultFirmware.hex)}</textarea></label><button type="button" id="cw-uno-upload" class="primary">Load firmware</button><p class="cw-inspector-sub">Compile for Arduino Uno / ATmega328P. GPIO, timers, interrupts, UART and ADC are executed by AVR8js. Use regulated 5 V at 5V and GND; VIN and USB power switching are not modeled. RESET is active low. The 3V3 output is limited to 50 mA. GPIO loading uses 25 Ω outputs and 30 kΩ pull-ups; propagation delay, thermal effects and USB programming hardware are outside this model.</p></section></div>`);
  $('#cw-traffic-hex').addEventListener('click',()=>download('traffic-uno.hex',globalThis.CircuitAVR.defaultFirmware.hex,'text/plain'));
  $('#cw-traffic-source').addEventListener('click',()=>{const a=document.createElement('a');a.href='/labs/circuit/firmware/traffic-uno.c';a.download='traffic-uno.c';a.click();});
  $('#cw-traffic-configure').addEventListener('click',()=>{const values=[0,1,2].map(i=>Number($('#cw-phase-'+i).value));if(values.some(v=>!Number.isInteger(v)||v<1||v>99)){toast('Use whole seconds from 1 to 99.');return;}checkpoint('Configure traffic program');const running=power;setPower(false);delete p.firmwareHex;p.trafficSeconds=values;creatorReset();closeOverlay();renderAll();save();if(running)setPower(true);});
  $('#cw-uno-upload').addEventListener('click',()=>{try{const value=$('#cw-uno-hex').value;new globalThis.CircuitAVR.UnoRuntime(value);checkpoint('Load Uno firmware');setPower(false);p.firmwareHex=value;creatorReset();closeOverlay();renderAll();save();toast('Firmware loaded. Power on to run it.');}catch(error){toast(error.message);}});
}

// Arduino Mega 2560 Rev3 headers, viewed from the component side in millimetres.
const megaHeaderRows=[
  [...Array.from({length:8},(_,i)=>['D'+i,6.35-i*2.54,-24.13]),
   ...Array.from({length:10},(_,i)=>[i<6?'D'+(i+8):['GND2','AREF','SDA','SCL'][i-6],-15.494-i*2.54,-24.13])],
  Array.from({length:8},(_,i)=>['D'+(i+14),9.144+i*2.54,-24.13]),
  ['NC','IOREF','RESET','3V3','5V','GND','GND3','VIN'].map((pin,i)=>[pin,-22.86+i*2.54,24.13]),
  Array.from({length:8},(_,i)=>['A'+i,-.508+i*2.54,24.13]),
  Array.from({length:8},(_,i)=>['A'+(i+8),22.352+i*2.54,24.13]),
  ...[0,1].map(row=>[
    ['5V'+(row+1),43.18+row*2.54,-20.32],
    ...Array.from({length:16},(_,i)=>['D'+(22+2*i+row),43.18+row*2.54,-17.78+i*2.54]),
    ['GND'+(4+row),43.18+row*2.54,22.86]
  ])
];
const megaPartDefinition={type:'mega',name:'Arduino Mega 2560 R3',category:'Controllers',icon:'circuit-board',description:'ATmega2560 · 54 digital I/O · 16 analog inputs'};
PARTS.push(megaPartDefinition);
EXTERNAL_PARTS.add('mega');
const megaExternalPorts=externalPorts;
externalPorts=part=>part.type==='mega'?megaHeaderRows.flat().map(([label,x,y])=>({label,point:local(part,x*BB.unitsPerMM,y*BB.unitsPerMM,10.1*BB.unitsPerMM)})):megaExternalPorts(part);
const megaPhysicalBody=physicalBody;
physicalBody=part=>{
  if(part.type!=='mega')return megaPhysicalBody(part);
  const scale=BB.unitsPerMM,center=local(part,-2*scale,0,0),sideways=Math.abs((part.r||0)%180)===90;
  return{x:center[0],y:center[1],w:(sideways?53.3:105.52)*scale,d:(sideways?105.52:53.3)*scale,z:0,top:13.2*scale};
};
const megaGenericPart=genericPart;
genericPart=part=>{
  if(part.type!=='mega'){megaGenericPart(part);return;}
  const unit=BB.unitsPerMM;
  const q=(x,y,z)=>local(part,x*unit,y*unit,z*unit);
  const box=(x,y,z,w,d,h,fill=C.top,stroke=C.ink)=>localBox(part,x*unit,y*unit,z*unit,w*unit,d*unit,h*unit,fill,stroke);
  const edge=part.id===selected?C.orange:C.ink;
  const outline=[[-50.76,-26.65],[45.72,-26.65],[50.76,-21.61],[50.76,20.32],[45.72,26.65],[-50.76,26.65]];
  face(outline.map(([x,y])=>q(x,y,1.6)),'#0b2940',edge,1);
  for(const [x,y] of [[-36.32,-24.13],[-35.05,24.13],[39.37,-20.32],[39.37,20.32],[48.26,0]]){
    circle3(...q(x,y,1.68),1.5*unit,C.ink,.9);
    circle3(...q(x,y,1.72),1.15*unit,C.void,.8);
  }
  box(-48,-11,1.6,13,12,11.5,C.side);
  box(-48,16,1.6,14,9,10,C.side);
  box(-33,-13,1.6,7,7,2.2,C.side,C.dim);
  box(5,1,1.6,14,14,1.35,C.side);
  text3('ATMEGA2560',q(5,1,3.1),C.ink,9);
  for(let i=-7;i<=7;i++){
    for(const side of[-1,1]){
      box(5+side*7.5,1+i*.78,1.6,1,.32,.35,C.ink,C.dim);
      box(5+i*.78,1+side*7.5,1.6,.32,1,.35,C.ink,C.dim);
    }
  }
  box(-18,1,1.6,9,3.6,2,C.side,C.dim);
  box(-41,-23,1.6,5,5,3,'#814e42');
  text3('MEGA 2560',q(23,2,2.1),C.ink,12);
  for(const row of megaHeaderRows){
    const xs=row.map(pin=>pin[1]),ys=row.map(pin=>pin[2]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    box((minX+maxX)/2,(minY+maxY)/2,1.6,maxX-minX+2.45,maxY-minY+2.45,8.45,C.void,C.dim);
    for(const [,x,y] of row){
      face([q(x-.63,y-.63,10.1),q(x+.63,y-.63,10.1),q(x+.63,y+.63,10.1),q(x-.63,y+.63,10.1)],'#4e6479',C.ink,.5);
    }
  }
};
const megaCreatorGraph=creatorGraph;
creatorGraph=()=>{
  const graph=megaCreatorGraph();
  for(const part of parts.filter(p=>p.type==='mega')){
    const port=pin=>'port:'+part.id+':'+pin;
    for(const [a,...others] of [['GND','GND2','GND3','GND4','GND5'],['5V','5V1','5V2','IOREF'],['D20','SDA'],['D21','SCL']]){
      for(const b of others)graph.join(port(a),port(b));
    }
  }
  return graph;
};
electricalGroups=creatorGraph;

// Board movement translates the carrier and every seated contact atomically.
let boardMoveGesture=null,boardMoveSelection=0;
function translateBreadboard(index,dx,dy,scene){
  const board=boards[index];if(!board||!Number.isFinite(dx)||!Number.isFinite(dy))return false;
  const f=boardProfile(board);if(f.external)return false;
  const next={...board,x:scene.board.x+dx,y:scene.board.y+dy};
  for(let i=0;i<boards.length;i++)if(i!==index){const other=boardProfile(boards[i]);if(!other.external&&Math.abs(next.x-boards[i].x)<f.halfX+other.halfX+8&&Math.abs(next.y-boards[i].y)<f.halfY+other.halfY+8)return false;}
  for(const part of parts)if(!scene.parts.some(item=>item.part===part)){const body=physicalBody(part);if(body&&EXTERNAL_PARTS.has(part.type)&&Math.abs(next.x-body.x)<f.halfX+(body.radius||body.w/2)&&Math.abs(next.y-body.y)<f.halfY+(body.radius||body.d/2))return false;}
  board.x=next.x;board.y=next.y;
  for(const item of scene.parts){item.part.x=item.x+dx;item.part.y=item.y+dy;}
  for(const item of scene.tips)item.wire[item.side]=[item.point[0]+dx,item.point[1]+dy,item.point[2]];
  wireStart=null;inspectedHole=null;labHover=null;creatorRefresh(true);return true;
}
function boardMoveSnapshot(index){const board=boards[index],contacts=new Set(boardHoleData(board,index).map(h=>holeKey(h.x,h.y)));return{board:{...board},parts:parts.filter(p=>p.board===index&&footprint(p).length).map(part=>({part,x:part.x,y:part.y})),tips:wires.flatMap(wire=>['a','b'].filter(side=>!wire[side+'Port']&&contacts.has(holeKey(wire[side][0],wire[side][1]))).map(side=>({wire,side,point:[...wire[side]]})))};}
const boardTool=document.createElement('button');boardTool.type='button';boardTool.dataset.tool='board';boardTool.className='cursor-interaction';boardTool.setAttribute('aria-label','Move breadboards with their circuits');boardTool.setAttribute('aria-pressed','false');boardTool.setAttribute('data-tooltip','Move a board and its seated parts');boardTool.innerHTML='<svg class="lucide" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="1"/><path d="M8 10h1m3 0h1m3 0h1M8 14h1m3 0h1m3 0h1M1 12h2m18 0h2"/></svg>';$('.cw-tools').appendChild(boardTool);
boardTool.addEventListener('click',()=>{setTool('board');canvas.style.cursor='grab';setText('#cw-camera-help','Drag a breadboard to move its components and wire ends together');});
canvas.addEventListener('pointerdown',event=>{
  if(event.button!==0||activeTool!=='board')return;event.preventDefault();event.stopImmediatePropagation();const point=screenWorld(event.offsetX,event.offsetY);if(point.valid===false)return;const index=boards.findIndex(b=>{const f=boardProfile(b);return!f.external&&Math.abs(point.x-b.x)<=f.halfX&&Math.abs(point.y-b.y)<=f.halfY;});
  if(index<0){toast('Drag the breadboard body to move the whole circuit.');return;}
  boardMoveSelection=index;boardMoveGesture={index,start:point,scene:boardMoveSnapshot(index),dx:0,dy:0,recorded:false};canvas.focus({preventScroll:true});canvas.setPointerCapture(event.pointerId);canvas.classList.add('dragging');
},{capture:true});
canvas.addEventListener('pointermove',event=>{if(!boardMoveGesture)return;event.preventDefault();event.stopImmediatePropagation();const point=screenWorld(event.offsetX,event.offsetY),g=boardMoveGesture;if(point.valid===false)return;const dx=Math.round((point.x-g.start.x)/BB.pitch)*BB.pitch,dy=Math.round((point.y-g.start.y)/BB.pitch)*BB.pitch;if(dx===g.dx&&dy===g.dy)return;if(!g.recorded){checkpoint('Move breadboard '+(g.index+1));g.recorded=true;}if(translateBreadboard(g.index,dx,dy,g.scene)){g.dx=dx;g.dy=dy;drawWorld();}},{capture:true});
function finishBoardMove(event){if(!boardMoveGesture)return;event.preventDefault();event.stopImmediatePropagation();if(event.type==='pointercancel')translateBreadboard(boardMoveGesture.index,0,0,boardMoveGesture.scene);boardMoveGesture=null;canvas.classList.remove('dragging');renderAll();save();}
canvas.addEventListener('pointerup',finishBoardMove,{capture:true});canvas.addEventListener('pointercancel',finishBoardMove,{capture:true});
root.addEventListener('keydown',event=>{if(event.key==='Escape'&&boardMoveGesture){translateBreadboard(boardMoveGesture.index,0,0,boardMoveGesture.scene);boardMoveGesture=null;canvas.classList.remove('dragging');renderAll();save();return;}if(event.target!==canvas||activeTool!=='board'||boardProfile(boards[boardMoveSelection]).external||!event.key.startsWith('Arrow'))return;event.preventDefault();event.stopImmediatePropagation();const step=BB.pitch*(event.shiftKey?5:1),dx=event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0,dy=event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0;checkpoint('Move breadboard '+(boardMoveSelection+1));if(!translateBreadboard(boardMoveSelection,dx,dy,boardMoveSnapshot(boardMoveSelection)))toast('That position overlaps another board or device.');renderAll();save();},{capture:true});
const boardReadings=updateReadings;updateReadings=()=>{boardReadings();if(activeTool==='board')setText('#cw-camera-help','Drag a board with its circuit · Arrow keys move one contact pitch');};

// Consistent physical blueprint details, with live light/switch states preserved.
const bandColors=['#26323f','#94745a','#cf7662','#da9b61','#e9ca72','#79a58a','#77a5c3','#b396bf','#a7b2be','#e0e1da'];
axial=(p,isDiode=false)=>{const length=isDiode?18:28,radius=isDiode?3.5:5.5,slices=16;for(let i=0;i<slices;i++){const a=i*tau/slices,b=(i+1)*tau/slices;face([local(p,-length/2,radius*Math.cos(a),14+radius*Math.sin(a)),local(p,length/2,radius*Math.cos(a),14+radius*Math.sin(a)),local(p,length/2,radius*Math.cos(b),14+radius*Math.sin(b)),local(p,-length/2,radius*Math.cos(b),14+radius*Math.sin(b))],isDiode?'#182a3a':'#3d4548',C.dim,.4);}if(isDiode){line(Array.from({length:25},(_,i)=>local(p,5,radius*1.03*Math.cos(i*tau/24),14+radius*1.03*Math.sin(i*tau/24))),'#d8d5c7',2);text3('K',local(p,12,0,20),C.dim,7);}else{const value=Math.max(1,p.value||1000),exponent=Math.floor(Math.log10(value))-1,digits=Math.round(value/10**exponent),bands=[Math.floor(digits/10)%10,digits%10,Math.max(0,Math.min(9,exponent)),-1];[-8,-3,3,10].forEach((x,index)=>line(Array.from({length:25},(_,i)=>local(p,x,radius*1.03*Math.cos(i*tau/24),14+radius*1.03*Math.sin(i*tau/24))),bands[index]<0?'#cbb07e':bandColors[bands[index]],1.65));}};
capacitor=(p,ceramic=false)=>{if(ceramic){const ring=Array.from({length:24},(_,i)=>local(p,11*Math.cos(i*tau/24),-3,18+9*Math.sin(i*tau/24))),back=Array.from({length:24},(_,i)=>local(p,11*Math.cos(i*tau/24),3,18+9*Math.sin(i*tau/24)));face(ring,'#304552',C.ink,.7);face(back,C.top,C.dim,.6);for(let i=0;i<24;i+=3)line([ring[i],back[i]],C.dim,.4);text3(p.value<1?'104':String(p.value||.1),local(p,0,-3.2,19),C.ink,7);}else{cylinder(p.x,p.y,9,12,36,'#183952',C.ink,24);circle3(p.x,p.y,45.2,9.4,'#99acb5',.8);localLine(p,[[-7,0,45.5],[7,0,45.5]],C.side,.8);localLine(p,[[0,-7,45.5],[0,7,45.5]],C.side,.8);localLine(p,[[9,2,10],[9,2,43]],'#b8c7ce',3.1);for(const z of[18,27,36])localLine(p,[[8,-.3,z],[10,4.3,z]],C.side,.8);text3((p.value||10)+'µ',local(p,-3,-11,28),C.ink,7);}};
switchPart=p=>{const dip=p.type==='dip',push=['push','tact'].includes(p.type);localBox(p,0,0,4,dip?48:push?28:32,dip?25:push?28:24,13,dip?'#363744':C.side,C.ink);if(dip){for(let i=0;i<4;i++){localBox(p,-18+i*BB.pitch,0,17.2,8,15,.7,C.void,C.dim);localBox(p,-18+i*BB.pitch,(p.value&(1<<i))?-3:3,18,6,8,2,'#c6c8bc',C.ink);text3(String(i+1),local(p,-18+i*BB.pitch,10,18),C.dim,6);}text3('ON',local(p,0,-10,18),C.ink,6);}else if(push){localBox(p,0,0,17.1,25,25,1.2,'#60788a',C.dim);for(const x of[-10,10])for(const y of[-10,10])circle3(...local(p,x,y,18.4),1.3,C.side,.7);cylinder(p.x,p.y,p.value?18:19,8,p.value?3:4,C.top,p.value?C.orange:C.ink,20);}else{localBox(p,0,0,17.1,22,12,.5,C.void,C.dim);localBox(p,0,p.value?4:-4,18,15,8,6,'#3e4f5a',C.ink);for(const x of[-5,0,5])localLine(p,[[x,p.value?1:-7,24.2],[x,p.value?7:-1,24.2]],C.dim,.5);}};
const detailedChip=dipChip;dipChip=p=>{detailedChip(p);const length=((p.pins||14)/2-1)*BB.pitch+({8:10,14:18,16:8,20:12,24:18,28:14,40:15}[p.pins]||12);if(length*projection(local(p,0,0,23)).k>70)text3('DIP-'+(p.pins||14),local(p,0,8,23),C.dim,6);};
const priorDetailedGeneric=genericPart;genericPart=p=>{if(p.type==='uno')return unoBlueprint(p);if(p.type==='trimmer'){localBox(p,0,0,4,22,22,10,'#214464',C.ink);cylinder(p.x,p.y,14,8,5,'#b5b8a5',C.dim,20);localLine(p,[[-5,0,19.4],[5,0,19.4]],C.side,1.5);circle3(...local(p,-7,-7,14.2),1,C.ink,.5);return;}if(p.type==='transistor'){cylinder(p.x,p.y,9,10.5,21,C.side,C.ink,24);localBox(p,0,-6,9,18,3,21,'#213343',C.dim);text3('NPN',local(p,0,-7.7,21),C.ink,7);return;}if(p.type==='buzzer'){cylinder(p.x,p.y,8,16,18,C.side,C.ink,24);cylinder(p.x,p.y,26,4,.4,C.void,C.dim,16);localLine(p,[[-10,0,26.6],[-5,0,26.6]],C.ink,.8);localLine(p,[[-7.5,-2.5,26.6],[-7.5,2.5,26.6]],C.ink,.8);return;}priorDetailedGeneric(p);};
const detailedInspector=renderInspector;renderInspector=()=>{detailedInspector();const p=selectedPart(),body=$('#cw-inspector-content');if(panel!=='properties'||!p)return;if(p.type==='resistor')body.insertAdjacentHTML('beforeend','<p class="cw-inspector-sub">Formed lead span: '+(p.leadSpanPitches||5)+' × 2.54 mm. Both tips use the same footprint as the electrical contacts.</p>');if(p.type==='led'){const selector=$('#cw-emission-color');selector?.addEventListener('change',()=>{p.forwardV={red:2,yellow:2.1,amber:2.1,green:2.2,blue:3,white:3}[selector.value]||2;},{capture:true});body.insertAdjacentHTML('beforeend','<label class="cw-field">Forward drop / V<input id="cw-led-forward" type="number" min="1" max="4" step=".05" value="'+(p.forwardV||2)+'"></label>');$('#cw-led-forward').addEventListener('change',e=>{const value=Number(e.target.value);if(value>=1&&value<=4){checkpoint('Configure LED forward drop');p.forwardV=value;creatorInputChanged();}});}};

creatorFitCamera=()=>{const extents=[];for(const board of boards){const f=boardProfile(board);if(f.external)continue;for(const x of[board.x-f.halfX,board.x+f.halfX])for(const y of[board.y-f.halfY,board.y+f.halfY])for(const z of[-8.5*UNO_MM,45])extents.push([x,y,z]);}for(const part of parts){const body=physicalBody(part),w=body?.radius?body.radius*2:body?.w||72,d=body?.radius?body.radius*2:body?.d||52;for(const x of[part.x-w/2,part.x+w/2])for(const y of[part.y-d/2,part.y+d/2])for(const z of[body?.z||0,body?.top||55])extents.push([x,y,z]);}if(!extents.length)return;Object.assign(camera,{zoom:1,panX:0,panY:0,cx:0,cy:0});let projected=extents.map(projection),left=Math.min(...projected.map(p=>p.x)),right=Math.max(...projected.map(p=>p.x)),top=Math.min(...projected.map(p=>p.y)),bottom=Math.max(...projected.map(p=>p.y));camera.zoom=clamp(Math.min((W-105)/Math.max(1,right-left),(H-100)/Math.max(1,bottom-top),1.5),.25,2);projected=extents.map(projection);left=Math.min(...projected.map(p=>p.x));right=Math.max(...projected.map(p=>p.x));top=Math.min(...projected.map(p=>p.y));bottom=Math.max(...projected.map(p=>p.y));camera.panX=(W+45)/2-(left+right)/2;camera.panY=(H-15)/2-(top+bottom)/2;drawWorld();updateReadings();};

LIGHT_COLORS.yellow='#ffd45f';
function trafficResistor(id,value=1000,owner,pin,side='1'){
  const pads=allBoardHoles(),byPosition=new Map(pads.map(h=>[holeKey(h.x,h.y),h])),used=new Set(parts.flatMap(p=>worldContacts(p).map(pin=>byPosition.get(holeKey(pin.point[0],pin.point[1]))?.group)).filter(Boolean));
  const lead=worldContacts(parts.find(p=>p.id===owner)).find(p=>p.label===String(pin)),anchor=byPosition.get(holeKey(lead.point[0],lead.point[1]));
  const board=boards[anchor.board];
  for(const row of anchor.y<board.y?[-66,-54,-42,-30]:[66,54,42,30])for(const span of[5,6,7,8,9,10,4,3,11,12])for(const direction of[1,-1]){
    const y=board.y+row;
    const otherX=anchor.x+direction*span*BB.pitch,firstX=side==='1'?anchor.x:otherX,secondX=side==='1'?otherX:anchor.x;
    const p={...defaultPart('resistor',(firstX+secondX)/2,y),id,value,r:firstX<secondX?0:180,leadSpanPitches:span},contacts=worldContacts(p).map(pin=>byPosition.get(holeKey(pin.point[0],pin.point[1])));
    if(contacts.some(h=>!h||h.group!==anchor.group&&used.has(h.group))||physicalBodyCollision(p))continue;
    const fit=findPlacement(p,p.x,p.y,{maxShift:.1});if(fit&&Math.abs(fit.x-p.x)<.1&&Math.abs(fit.y-p.y)<.1)return creatorPlace(p);
  }
  throw Error('No isolated terminal groups remain for '+id);
}
function trafficJoin(id,pin,targetId,targetPin){const a=parts.find(p=>p.id===id),b=parts.find(p=>p.id===targetId);if(a&&b){const graph=creatorGraph(),pa=worldContacts(a).find(p=>p.label===String(pin)),pb=worldContacts(b).find(p=>p.label===String(targetPin));if(pa&&pb&&graph.at.get(holeKey(pa.point[0],pa.point[1]))?.group===graph.at.get(holeKey(pb.point[0],pb.point[1]))?.group)return;}creatorAutoJoin(id,pin,targetId,targetPin);}
function creatorTrafficLesson(record=true){
  if(record)checkpoint('Open Uno traffic light');power=false;paused=false;cancelAnimationFrame(raf);raf=0;parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'},{type:'half',x:60,y:330,railMode:'continuous'}];
  creatorPlace({type:'uno',id:'UNO1',x:-620,y:0,r:0,trafficSeconds:[15,15,3]});creatorPlace({...defaultPart('supply',-620,205),id:'PS1',value:5});
  creatorPlace({...defaultPart('chip',-270,0),id:'U_ONES',code:'CD4511',pins:16});creatorPlace({...defaultPart('chip',-150,0),id:'U_TENS',code:'CD4511',pins:16});
  creatorPlace({...defaultPart('seven',24,330),id:'DS_TENS',lightColor:'red'});creatorPlace({...defaultPart('seven',120,330),id:'DS_ONES',lightColor:'red'});
  for(const [id,x,color]of[['D_RED',180,'red'],['D_YELLOW',240,'yellow'],['D_GREEN',300,'green']])creatorPlace({...defaultPart('led',x,54),id,lightColor:color,forwardV:{red:2,yellow:2.1,green:2.2}[color]});
  const driverPins={a:13,b:12,c:11,d:10,e:9,f:15,g:14};
  for(const digit of['ONES','TENS'])for(const letter of'abcdefg')trafficResistor('R_'+digit+'_'+letter,1000,'U_'+digit,driverPins[letter]);
  for(const color of['RED','YELLOW','GREEN'])trafficResistor('R_'+color,330,'D_'+color,'A','2');
  creatorAutoJoin('PS1','+','UP+');creatorAutoJoin('PS1','-','UP-');creatorAutoJoin('UNO1','5V','UP+');creatorAutoJoin('UNO1','GND','UP-');
  const inputPins=[7,1,2,6],displayPins={a:7,b:6,c:4,d:2,e:1,f:9,g:10};
  for(const [digit,startPin]of[['ONES',2],['TENS',6]]){
    const id='U_'+digit,display='DS_'+digit;for(const pin of[16,3,4])creatorAutoJoin(id,pin,'UP+');for(const pin of[8,5])creatorAutoJoin(id,pin,'UP-');
    inputPins.forEach((pin,i)=>creatorAutoJoin('UNO1','D'+(startPin+i),id,pin));
    for(const letter of'abcdefg'){trafficJoin(id,driverPins[letter],'R_'+digit+'_'+letter,1);creatorAutoJoin('R_'+digit+'_'+letter,2,display,displayPins[letter]);}creatorAutoJoin(display,3,'UP-');
  }
  for(const [i,color]of['RED','YELLOW','GREEN'].entries()){creatorAutoJoin('UNO1','D'+(10+i),'R_'+color,1);trafficJoin('R_'+color,2,'D_'+color,'A');creatorAutoJoin('D_'+color,'K','UP-');}
  project='custom';labTitle='Uno traffic light · two-digit countdown';selected='UNO1';labScope={part:'D_RED',pin:'A'};activeTool='orbit';panel='properties';view='build';camera={yaw:-.23,elevation:1.08,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();if(record)save();
}
const trafficNewDialog=creatorNewDialog;creatorNewDialog=()=>{trafficNewDialog();$('#cw-utility-body .cw-export-buttons')?.insertAdjacentHTML('afterbegin','<button type="button" id="cw-create-traffic" class="primary">Uno traffic light</button>');$('#cw-create-traffic')?.addEventListener('click',()=>{creatorTrafficLesson();setPower(true);});};
const trafficPlaceAt=placeAt;placeAt=(x,y)=>{if(placing?.kind==='boards'&&['uno','mega'].includes(placing.type))placing={...PARTS.find(p=>p.type===placing.type),kind:'parts'};trafficPlaceAt(x,y);};
function sameCircuitGeometry(a,b){const canonical=value=>JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);return['parts','wires','boards','notes'].every(key=>canonical(a[key]||[])===canonical(b[key]||[]));}
const previousTrafficInit=initializeCreator;initializeCreator=()=>{
  const state=circuitStore.widgetState,stored=state?.privateContent;
  if(validStoredScene(stored)){
    creatorDisplayLesson(false);const oldStarter=snapshot();
    if(!sameCircuitGeometry(stored,oldStarter)){hydrate(state);renderAll();return;}
  }
  creatorTrafficLesson(false);setPower(true);
};
const trafficStrip=document.createElement('div');trafficStrip.className='cw-traffic-strip';trafficStrip.id='cw-traffic-strip';trafficStrip.hidden=true;root.insertBefore(trafficStrip,$('.cw-workspace'));
const trafficUpdate=updateReadings;let lastTrafficSummary='';updateReadings=()=>{trafficUpdate();const uno=parts.find(p=>p.type==='uno'),entry=uno&&unoRuntimes.get(uno.id),state=workerTraffic.get(uno?.id)||entry?.runtime.traffic,lights=['RED','YELLOW','GREEN'].map(color=>({color,on:power&&!!labResult?.readings['D_'+color]?.on}));if(!state||!parts.some(p=>p.id==='DS_ONES')){trafficStrip.hidden=true;return;}trafficStrip.hidden=false;const phase=['RED','GREEN','YELLOW'][state.phase]||'RESET',measured=lights.filter(p=>p.on).map(p=>p.color),summary=JSON.stringify([power,paused,phase,state.remaining,measured]);if(summary===lastTrafficSummary)return;lastTrafficSummary=summary;trafficStrip.innerHTML='<span class="cw-mono">UNO / TRAFFIC CONTROL</span><strong>'+(!power?'POWER OFF':measured.length===1&&measured[0]===phase?phase+' · '+String(state.remaining).padStart(2,'0')+' s':'CHECK WIRING')+'</strong><span>'+lights.map(light=>'<i class="cw-traffic-lamp" data-on="'+light.on+'" style="--lamp:'+LIGHT_COLORS[light.color.toLowerCase()]+'" aria-label="'+light.color+(light.on?' on':' off')+'"></i>').join('')+'</span>';};

// Reuse immutable geometry/topology until the editable scene actually changes.
const holeDataSource=boardHoleData,holeDataMemo=new WeakMap();
boardHoleData=(board,index=0)=>{const key=JSON.stringify([index,board]),cached=holeDataMemo.get(board);if(cached?.key===key)return cached.pads;const pads=holeDataSource(board,index);holeDataMemo.set(board,{key,pads});return pads;};
let preparedCircuit=null;
const sceneSource=creatorScene;
function prepareCircuit(){const signature=JSON.stringify([parts,wires,boards]);if(!preparedCircuit||preparedCircuit.signature!==signature)preparedCircuit={signature,scene:attachPhysicalStates(sceneSource())};return preparedCircuit;}
creatorScene=(overrides={})=>Object.keys(overrides).length?sceneSource(overrides):prepareCircuit().scene;
creatorRefresh=(force=false)=>{const {signature,scene}=prepareCircuit();if(force||signature!==labSignature){const topology=JSON.stringify(scene.parts.map(p=>[p.id,p.type,p.code,p.nodes]));if(topology!==labTopology){labSimulator.reset();labTrace=[];labTopology=topology;}labSignature=signature;labResult=labSimulator.solve(scene,0,simTime);}return labResult;};
creatorWireColor=wire=>{if(/^#[0-9a-f]{6}$/i.test(wire.color||''))return wire.color;const graph=(preparedCircuit||prepareCircuit()).scene.graph,node=graph.find(graph.endpoint(wire,'a')),v=labResult?.reachable.has(node)?labResult.voltages[node]:null;return v===null?C.line:v>2.5?C.orange:C.blue;};
let projectionMemo=null;
projection=p=>{let m=projectionMemo;if(!m||m.yaw!==camera.yaw||m.elevation!==camera.elevation||m.zoom!==camera.zoom||m.W!==W||m.H!==H){m=projectionMemo={yaw:camera.yaw,elevation:camera.elevation,zoom:camera.zoom,W,H,c:Math.cos(camera.yaw),s:Math.sin(camera.yaw),se:Math.sin(camera.elevation),ce:Math.cos(camera.elevation),base:Math.min(W/600,H/430)*camera.zoom};}const x=p[0]-camera.cx,y=p[1]-camera.cy,z=p[2]||0,u=m.c*x-m.s*y,v=m.s*x+m.c*y,depth=m.ce*v+m.se*z,k=m.base*900/(900-depth);return{x:W/2+camera.panX+u*k,y:H/2+camera.panY+(m.se*v-m.ce*z)*k,depth,k};};
let lastWorldResult=null;
const performanceDraw=drawWorld;drawWorld=()=>{performanceDraw();lastWorldResult=labResult;};
tick=now=>{raf=0;if(!power||paused||!visible||document.hidden)return;if(lastFrame)creatorAdvance(Math.min((now-lastFrame)/1000,.25)*simSpeed);lastFrame=now;if(worldDirty||labResult!==lastWorldResult)drawWorld();drawScope();if(now-lastUiDraw>200){updateReadings();lastUiDraw=now;}if(power&&!paused)raf=requestAnimationFrame(tick);};

// Off-board devices use flexible jumpers; seated hole-to-hole runs stay solid.
const WIRE_PALETTE=[['Red','#ed716b'],['Black','#637385'],['Blue','#72aee6'],['Green','#72c89b'],['Yellow','#edd273'],['Orange','#eea26d'],['Purple','#b995dd'],['White','#dae1e7']];
let newWireColor='#ed716b';
const flatWirePath=solidWirePath;
function wireKind(wire){if(wire.aPort||wire.bPort)return'jumper';const boardAt=point=>boards.findIndex(board=>{const p=boardProfile(board);return!p.external&&Math.abs(point[0]-board.x)<=p.halfX&&Math.abs(point[1]-board.y)<=p.halfY;});const a=wire.a&&boardAt(wire.a),b=wire.b&&boardAt(wire.b);return a<0||b<0||a!==b?'jumper':'solid';}
solidWirePath=(wire,xray=layers.xray)=>{
  if(wireKind(wire)==='solid')return flatWirePath(wire,xray);
  const a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b');if(!a||!b)return[];
  const visible=point=>xray?point:[point[0],point[1],Math.max(BB.surface+.05,point[2])],start=visible(a),end=visible(b),distance=Math.hypot(b[0]-a[0],b[1]-a[1]),rise=Math.min(80,Math.max(28,distance*.12)),top=Math.max(start[2],end[2])+rise,result=[];
  const c1=[start[0],start[1],top],c2=[end[0],end[1],top];
  for(let i=0;i<=24;i++){const t=i/24,s=1-t;result.push(start.map((v,k)=>s*s*s*v+3*s*s*t*c1[k]+3*s*t*t*c2[k]+t*t*t*end[k]));}
  // Preserve exact electrical contact points independently of visible insulation.
  if(xray){result[0]=[...a];result[result.length-1]=[...b];}return result;
};
const coloredConnect=creatorConnect;creatorConnect=(a,b)=>{const length=wires.length,added=coloredConnect(a,b);if(added&&wires.length>length){wires.at(-1).color=newWireColor;creatorRefresh(true);drawWorld();save();}return added;};
function wireEndpointLabel(wire,side){const port=wire[side+'Port'];if(port)return port.part+'.'+port.pin;const point=wire[side],h=allBoardHoles().find(h=>holeKey(h.x,h.y)===holeKey(point[0],point[1]));return h?(h.board+1)+':'+h.label:'Unconnected';}
function openWireColors(){
  openUtility('WIRES / COLOR CODING','Give each connection a clear identity.','Choose a color for new wires, or recolor any existing jumper or solid wire.',`<div class="cw-wire-palette" role="group" aria-label="Wire color presets">${WIRE_PALETTE.map(([name,color])=>'<button type="button" class="cw-wire-swatch" data-wire-color="'+color+'" style="--wire-swatch:'+color+'" aria-label="'+name+' wire" title="'+name+'"></button>').join('')}</div><label class="cw-field">Connection<select id="cw-wire-target"><option value="new">New wires</option>${wires.map((w,i)=>'<option value="'+i+'">'+(i+1)+' · '+escapeHTML(wireEndpointLabel(w,'a'))+' → '+escapeHTML(wireEndpointLabel(w,'b'))+' / '+wireKind(w)+'</option>').join('')}</select></label><label class="cw-field">Wire color<input type="color" id="cw-wire-color" value="${newWireColor}"></label><p id="cw-wire-color-caption" class="cw-inspector-sub">New wires use this color. Changing insulation color does not change connectivity or signal voltage.</p>`);
  const target=$('#cw-wire-target'),picker=$('#cw-wire-color');
  const apply=color=>{if(!/^#[0-9a-f]{6}$/i.test(color))return;picker.value=color;if(target.value==='new'){newWireColor=color;setText('#cw-wire-color-caption','New wires use '+color+'. Solid wire stays flat; off-board connections use flexible jumpers.');}else{const wire=wires[Number(target.value)];if(!wire)return;checkpoint('Change wire color');wire.color=color;creatorRefresh(true);drawWorld();save();setText('#cw-wire-color-caption','Updated wire '+(Number(target.value)+1)+' to '+color+'. Exact endpoints are unchanged.');}wireColorButton.style.setProperty('--wire-color',color);};
  for(const swatch of $$('[data-wire-color]'))swatch.addEventListener('click',()=>apply(swatch.dataset.wireColor));
  picker.addEventListener('change',()=>apply(picker.value));target.addEventListener('change',()=>{picker.value=target.value==='new'?newWireColor:wires[Number(target.value)]?.color||newWireColor;});
}
const wireColorButton=document.createElement('button');wireColorButton.type='button';wireColorButton.id='cw-wire-colors';wireColorButton.className='outline cursor-interaction';wireColorButton.innerHTML='<span class="cw-wire-color-dot" aria-hidden="true"></span>Wire colors';wireColorButton.style.setProperty('--wire-color',newWireColor);wireColorButton.addEventListener('click',openWireColors);$('#cw-browse').insertAdjacentElement('afterend',wireColorButton);

const paletteTraffic=creatorTrafficLesson;creatorTrafficLesson=(record=true)=>{paletteTraffic(record);const graph=creatorGraph(),positive=graph.find('port:PS1:+'),negative=graph.find('port:PS1:-');for(const wire of wires){const net=graph.find(graph.endpoint(wire,'a')),port=wire.aPort||wire.bPort;wire.color=net===negative?'#637385':net===positive?'#ed716b':port?.part==='UNO1'?({D10:'#ed716b',D11:'#edd273',D12:'#72c89b'}[port.pin]||(Number(port.pin.slice(1))<6?'#72aee6':'#b995dd')):'#72aee6';}creatorRefresh(true);drawWorld();if(record)save();};

// Collision and fit bounds cover the rendered housing as well as its contacts.
const bodyBeforeAudit=physicalBody;
physicalBody=part=>{const existing=bodyBeforeAudit(part);if(existing){if(part.type==='uno'){const center=local(part,-3*BB.unitsPerMM,0,0),rotated=Math.abs((part.r||0)%180)===90;return{...existing,x:center[0],y:center[1],w:(rotated?53.4:74.6)*BB.unitsPerMM,d:(rotated?74.6:53.4)*BB.unitsPerMM};}if(part.type==='nano')return{...existing,z:2};if(part.type==='buzzer')return{...existing,top:26.6};if(part.type==='trimmer')return{...existing,top:19.5};if(part.type==='transistor')return{...existing,radius:11.8};if(part.type==='oscillator')return{...existing,top:26.3};return existing;}const profile={supply:[67,45,0,35],generator:[67,45,0,35],servo:[60,44,1,38],lcd:[190,78,2,11.5],keyboard:[95,65,3,12],vga:[75,24,0,74],serial:[37,18,1,14],logicinput:[52,36,0,21],label:[65,24,.6,1.4]}[part.type];if(!profile)return null;let[w,d,z,top]=profile;if(Math.abs((part.r||0)%180)===90)[w,d]=[d,w];return{x:part.x,y:part.y,w,d,z,top};};
const REFERENCE_PIN_NAMES={lcd:['VSS / ground','VDD / +5 V','VO / contrast','RS / register select','R/W / read-write','E / enable','D0','D1','D2','D3','D4','D5','D6','D7','A / backlight anode','K / backlight cathode'],serial:['DCD','RXD','TXD','DTR','GND','DSR','RTS','CTS','RI'],keyboard:['DATA','NC','GND','VCC / +5 V','CLOCK','NC'],vga:['RED','GREEN','BLUE','ID2 / reserved','GND','RED GND','GREEN GND','BLUE GND','+5 V / DDC','SYNC GND','ID0 / reserved','SDA / DDC','HSYNC','VSYNC','SCL / DDC']};
const portsBeforeAudit=externalPorts;externalPorts=part=>{
  if(part.type==='lcd')return REFERENCE_PIN_NAMES.lcd.map((_,i)=>({label:String(i+1),point:local(part,-90+i*BB.pitch,-35,9)}));
  if(part.type==='serial')return REFERENCE_PIN_NAMES.serial.map((_,i)=>({label:String(i+1),point:local(part,i<5?-12+i*6:-9+(i-5)*6,i<5?-3:3,14)}));
  if(part.type==='keyboard')return REFERENCE_PIN_NAMES.keyboard.map((_,i)=>({label:String(i+1),point:local(part,-15+i*6,-26,10)}));
  if(part.type==='vga')return REFERENCE_PIN_NAMES.vga.map((_,i)=>({label:String(i+1),point:local(part,-12+(i%5)*6,-6+Math.floor(i/5)*6,4)}));
  return portsBeforeAudit(part);
};
const bodyDetails=genericPart;genericPart=part=>{bodyDetails(part);if(['keyboard','vga'].includes(part.type))for(const pin of externalPorts(part)){circle3(...pin.point,1.1,C.ink,.6);}};
function deviceSizing(part){const b=physicalBody(part),pins=footprint(part),mm=value=>(value/BB.unitsPerMM).toFixed(2),xs=pins.map(p=>p.x),ys=pins.map(p=>p.y);return{body:b?(b.radius?mm(b.radius*2)+' mm diameter':mm(b.w)+' × '+mm(b.d)+' mm'):'Annotation',height:b?mm(b.top-b.z)+' mm':'—',leadSpan:pins.length?mm(Math.max(...xs)-Math.min(...xs))+' × '+mm(Math.max(...ys)-Math.min(...ys))+' mm':'Off-board connector',leadDiameter:pins.length?mm(BB.leadDiameter)+' mm':'—',pitch:pins.length?'2.54 mm formed lead grid':'Connector-specific',housing:EXTERNAL_PARTS.has(part.type)&&part.type!=='uno'?'Illustrative instrument housing; dimensions refer to the lab model.':'Nominal package in the shared millimetre scale.'};}
const sizingInspector=renderInspector;renderInspector=()=>{sizingInspector();const part=selectedPart();if(panel!=='properties'||!part)return;const s=deviceSizing(part);$('#cw-inspector-content').insertAdjacentHTML('beforeend','<details class="cw-details"><summary>Package sizing</summary><p class="cw-inspector-sub">Body: '+escapeHTML(s.body)+'<br>Height: '+s.height+'<br>Lead span: '+s.leadSpan+'<br>Lead diameter: '+s.leadDiameter+'<br>'+s.pitch+'</p><p class="cw-inspector-sub">'+s.housing+'</p></details>');};

// Physical lead labels and live pin information share the same contacts as wiring.
const PIN_NAMES={
  '555':{1:'GND',2:'TRIG',3:'OUT',4:'/RESET',5:'CTRL',6:'THRESH',7:'DISCH',8:'VCC'},
  '4511':{1:'B / BCD bit 1',2:'C / BCD bit 2',3:'/LT / lamp test',4:'/BL / blanking',5:'LE / latch enable',6:'D / BCD bit 3',7:'A / BCD bit 0',8:'GND',9:'e / segment',10:'d / segment',11:'c / segment',12:'b / segment',13:'a / segment',14:'g / segment',15:'f / segment',16:'VDD'},
  '595':{1:'QB',2:'QC',3:'QD',4:'QE',5:'QF',6:'QG',7:'QH',8:'GND',9:"QH′ / serial out",10:'/SRCLR',11:'SRCLK / shift clock',12:'RCLK / latch clock',13:'/OE',14:'SER / data',15:'QA',16:'VCC'}
};
const SEVEN_PINS={1:'e / segment',2:'d / segment',3:'COM / common cathode',4:'c / segment',5:'DP / decimal point',6:'b / segment',7:'a / segment',8:'COM / common cathode',9:'f / segment',10:'g / segment'};
function pinName(part,label){
  if(REFERENCE_PIN_NAMES[part.type])return REFERENCE_PIN_NAMES[part.type][Number(label)-1]||label;
  if(part.type==='chip'){const model=LogicModels.forPart(part),suffix=(part.code||'').replace(/^74(?:HCT|HC|LS)|^CD/,'');if(PIN_NAMES[suffix]?.[label])return PIN_NAMES[suffix][label];if(model?.labels?.[label])return model.labels[label];for(const [index,gate]of(model?.gates||[]).entries()){const p=gate.indexOf(Number(label));if(p>=0)return(index+1)+(p===gate.length-1?'Y':String.fromCharCode(65+p))+' / '+(p===gate.length-1?'output':'input');}return model?.inputs.includes(Number(label))?'Input P'+label:model?.outputs.includes(Number(label))?'Output P'+label:'P'+label+' / role not verified';}
  if(part.type==='seven')return SEVEN_PINS[label]||label;
  if(part.type==='nano')return nanoPinNames[Number(label)-1]||label;
  if(part.type==='resistor'||part.type==='ceramic')return'Terminal '+label+' / non-polarized';
  if(part.type==='diode')return label==='1'?'A / anode':'K / cathode, stripe';
  if(part.type==='led')return label==='A'?'A / anode (+)':'K / cathode (−), flat side';
  if(part.type==='rgb')return label==='COM'?'COM / common cathode':label+' / anode';
  if(part.type==='electrolytic')return label==='+'?'+ / positive':'− / negative, stripe';
  if(part.type==='transistor')return({E:'Emitter',B:'Base',C:'Collector'})[label]||label;
  if(part.type==='trimmer')return label==='2'?'2 / wiper':label+' / resistance end';
  if(part.type==='slide')return label==='2'?'2 / common':label+' / switched throw';
  if(part.type==='onoff')return label==='3'?'3 / unused in this model':label+' / switch contact';
  if(part.type==='push'||part.type==='tact')return label+' / paired with '+({1:3,3:1,2:4,4:2})[label];
  if(part.type==='dip')return label+' / switch '+(Number(label)<=4?label:9-Number(label))+' contact';
  if(part.type==='servo')return({GND:'GND / return',VCC:'VCC / servo power',SIG:'SIG / PWM input'})[label]||label;
  if(part.type==='uno'){if(/^GND/.test(label))return'GND / common return';return({NC:'NC / reserved',IOREF:'IOREF / 5 V logic reference',RESET:'RESET / active low',VIN:'VIN / reference only',AREF:'AREF / ADC reference',SDA:'SDA / shared with A4',SCL:'SCL / shared with A5','3V3':'3V3 / 3.3 V output, 50 mA max','5V':'5V / regulated 5 V supply'})[label]||label+(/^A/.test(label)?' / analog input or GPIO':' / digital GPIO');}
  if(part.type==='supply'||part.type==='generator')return label==='+'?'+ / source output':'− / source return';
  if(part.type==='probe')return'IN / high impedance probe';
  if(part.type==='logicinput')return label==='OUT'?'OUT / 0 or 1 source':'GND / instrument return';
  if(part.type==='oscillator')return({1:'NC / unused',2:'GND',3:'OUT / clock',4:'VCC'})[label]||label;
  if(part.type==='matrix'||part.type==='rgbmatrix')return'P'+label+' / '+(Number(label)<=8?'row '+label:'column '+(Number(label)-8))+' (lab package)';
  if(part.type==='module')return'P'+label+' / LED '+(Number(label)<=8?label:17-Number(label))+' '+(Number(label)<=8?'anode':'cathode');
  return label;
}
function allPartPins(part){return[...worldContacts(part),...externalPorts(part).map(p=>({label:p.label,point:p.point,external:true}))];}
function pinConfigurationNote(part){if(part.type==='chip')return'Top view: the dot marks pin 1 beside the notch. Numbering continues around the package. Rotation moves this whole pin configuration.';if(part.type==='seven')return'Common-cathode 10-pin lab package. Pins 3 and 8 are common cathodes; every segment needs a series resistor.';if(part.type==='transistor')return'This lab uses an E–B–C NPN configuration with formed breadboard leads. Real transistor pinouts vary by model and manufacturer.';if(part.type==='nano')return'30-pin Nano header configuration; this device is reference-only in the electrical simulator.';if(EXTERNAL_PARTS.has(part.type))return'Off-board device: connect its sockets with flexible jumper wires. It is not inserted into the breadboard.';return'Hover or tap a lead to see its terminal, connection and live reading. Lead tips share the exact same holes as the electrical model.';}
function pinInformation(part,label){const pin=allPartPins(part).find(pin=>pin.label===String(label));if(!pin)return null;const hole=pin.external?null:allBoardHoles().find(h=>holeKey(h.x,h.y)===holeKey(pin.point[0],pin.point[1])),reading=labResult?.readings[part.id]?.pins[label],model=LogicModels.forPart(part),reference=part.type==='chip'&&!model&&part.code!=='555'||['nano','lcd','vga','keyboard','serial','rgbmatrix'].includes(part.type);return{part:part.id,label:String(label),name:pinName(part,String(label)),point:pin.point,hole:hole?'Board '+(hole.board+1)+' · '+hole.label:'Off-board socket',strip:hole?.kind==='terminal'?hole.side+' · column '+hole.col:hole?.rail||'Jumper connection',voltage:power?(reading?.voltage===null||!reading?'Floating':reading.voltage.toFixed(2)+' V'):'Power off',logic:power?(reading?.logic??'—'):'—',reference,orientation:pinConfigurationNote(part)};}
function openPinConfiguration(part){const pins=allPartPins(part);openUtility('PIN CONFIGURATION',part.id+' / '+(part.code||PARTS.find(p=>p.type===part.type)?.name||part.type),pinConfigurationNote(part),'<div class="cw-truth-wrap"><table class="cw-truth"><thead><tr><th>Pin</th><th>Name / function</th><th>Connection</th><th>Voltage</th><th>Logic</th></tr></thead><tbody>'+pins.map(pin=>{const r=pinInformation(part,pin.label);return'<tr><td>'+escapeHTML(pin.label)+'</td><td>'+escapeHTML(r.name)+'</td><td>'+escapeHTML(r.hole)+'</td><td>'+escapeHTML(r.voltage)+'</td><td>'+escapeHTML(String(r.logic))+'</td></tr>';}).join('')+'</tbody></table></div><p class="cw-inspector-sub">'+(pins.length?pins.length+' terminals. Pin labels describe this lab’s selected package. Reference-only pin functions and real hardware variants require their matching datasheet.':'This is an annotation with no electrical terminals.')+'</p>');}
const pinInspector=renderInspector;renderInspector=()=>{pinInspector();const p=selectedPart();if(panel!=='properties'||!p)return;const body=$('#cw-inspector-content');body.insertAdjacentHTML('beforeend','<button type="button" id="cw-pin-configuration" class="outline">Pin configuration</button><p class="cw-inspector-sub">Hover a leg for its pin details. On a touch screen, tap a leg.</p>');$('#cw-pin-configuration').addEventListener('click',()=>openPinConfiguration(p));};
const pinTooltip=document.createElement('div');pinTooltip.id='cw-pin-tooltip';pinTooltip.className='cw-pin-tooltip';pinTooltip.hidden=true;pinTooltip.setAttribute('role','status');$('.cw-stage').appendChild(pinTooltip);
let pinHitEntries=[],activePinInfo=null,pinTouchStart=null;
function rebuildPinHits(){pinHitEntries=parts.flatMap(part=>allPartPins(part).map(pin=>{let points;if(pin.external)points=[projection(pin.point)];else{const root=pin.root,knee=local(part,pin.x,pin.y,Math.max(3,root[2]*.55));points=[projection(local(part,...root)),projection(knee),projection(local(part,pin.x,pin.y,BB.surface))];}return{part:part.id,label:pin.label,points,tip:projection(pin.point)};}));}
const pinDraw=drawWorld;drawWorld=()=>{pinDraw();rebuildPinHits();if(activePinInfo)refreshPinTooltip();};
function segmentDistance(x,y,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy);}
function pinHitAt(x,y){let best=null;for(const pin of pinHitEntries){let distance=pin.points.length===1?Math.hypot(x-pin.points[0].x,y-pin.points[0].y):Infinity;for(let i=1;i<pin.points.length;i++)distance=Math.min(distance,segmentDistance(x,y,pin.points[i-1],pin.points[i]));if(distance<7&&(!best||distance<best.distance))best={...pin,distance};}return best;}
function refreshPinTooltip(){const p=activePinInfo&&parts.find(p=>p.id===activePinInfo.part),r=p&&pinInformation(p,activePinInfo.label);if(!r){pinTooltip.hidden=true;return;}const html='<strong>'+escapeHTML(r.part+' · '+r.label)+'</strong><span>'+escapeHTML(r.name)+'</span><span>'+escapeHTML(r.hole+' / '+r.strip)+'</span><span>'+escapeHTML(r.voltage+' · logic '+r.logic)+(r.reference?' · reference only':'')+'</span>';if(pinTooltip.innerHTML!==html)pinTooltip.innerHTML=html;pinTooltip.hidden=false;pinTooltip.style.left=Math.max(8,Math.min(W-260,activePinInfo.x+16))+'px';pinTooltip.style.top=Math.max(8,Math.min(H-130,activePinInfo.y+18))+'px';}
function showPinHit(hit,x,y){activePinInfo=hit?{part:hit.part,label:hit.label,x,y}:null;if(hit)refreshPinTooltip();else pinTooltip.hidden=true;}
canvas.addEventListener('pointermove',event=>{if(gesture||boardMoveGesture||placing||view!=='build'||event.pointerType==='touch')return;showPinHit(pinHitAt(event.offsetX,event.offsetY),event.offsetX,event.offsetY);});
canvas.addEventListener('pointerleave',event=>{if(event.pointerType==='touch')return;activePinInfo=null;pinTooltip.hidden=true;});
root.addEventListener('pointerdown',event=>{if(event.target!==canvas){activePinInfo=null;pinTooltip.hidden=true;}});
canvas.addEventListener('pointerdown',event=>{pinTooltip.hidden=true;activePinInfo=null;if(event.pointerType==='touch')pinTouchStart={x:event.offsetX,y:event.offsetY};});
canvas.addEventListener('pointerup',event=>{if(event.pointerType==='touch'&&pinTouchStart&&activeTool!=='wire'&&activeTool!=='board'&&Math.hypot(event.offsetX-pinTouchStart.x,event.offsetY-pinTouchStart.y)<8)showPinHit(pinHitAt(event.offsetX,event.offsetY),event.offsetX,event.offsetY);pinTouchStart=null;});
const pinReadings=updateReadings;updateReadings=()=>{pinReadings();if(activePinInfo)refreshPinTooltip();};

// Native board outlines and contact rows are in millimetres. Fine PCB routing
// is simplified; the device silhouettes and all jumper endpoints stay native.
function drawControllerBoard(part,def,{box,path,polygon,label,vertical}){
 const ink=selected===part.id?C.orange:C.ink,metal='#9bb0bb',pcb='#16445b',copper='#b9a56e',dark='#102b3e',padZ=part.type==='pico'?1:1.6;
 const chip=(x,y,w,d,h=1.1,text='')=>{box(x,y,padZ,w,d,h,C.side);for(const side of[-1,1])for(let i=0;i<Math.max(4,Math.round(w/.7));i++)box(x+(i-(Math.max(4,Math.round(w/.7))-1)/2)*.65,y+side*(d/2+.35),padZ+.05,.25,.8,.12,metal,C.dim);if(text)label(text,x,y,padZ+.02+h,6);};
 const smd=(x,y,w=1.6,d=.8,fill=C.side)=>{box(x,y,padZ,w,d,.5,fill,C.dim);for(const side of[-1,1])box(x+side*w*.4,y,padZ,w*.2,d,.52,metal,C.dim);};
 const usb=(x,y,z,facing=-1)=>{box(x,y,z,7.5,5.7,2.9,metal);box(x,y+facing*2.86,z+.35,6.5,.08,1.9,dark,C.dim);box(x,y+facing*2.94,z+.6,4.8,.08,.55,C.side);for(let i=0;i<5;i++)box(x+(i-2)*.65,y+facing*2.98,z+.65,.2,.12,.35,copper,C.dim);for(const dx of[-3.3,3.3])box(x+dx,y+.8,z+.2,.8,1.5,.6,metal,C.dim);};
 const key=(x,y,name,down=false)=>{box(x,y,padZ,4.5,3.4,1.1,metal,C.dim);box(x,y,padZ+1.1,2.2,1.8,down?.35:.65,C.side);label(name,x,y+2.35,padZ+.08,5);};
 if(part.type==='pico'){
  box(0,0,0,21,51,1,pcb,ink);usb(0,-23.1,1);
  // Castellated copper land, plated hole, and edge half-hole on each pad.
  for(const p of def.pins){box(p.x,p.y,1.01,p.name.startsWith('SW')?1.8:3.1,1.8,.035,copper,C.dim);vertical(p.x,p.y,1.06,.49,.025,dark,12);if(Math.abs(p.x)>8)vertical(Math.sign(p.x)*10.49,p.y,1.02,.5,.035,dark,10);}
  for(const x of[-5.7,5.7])for(const y of[-23.5,23.5]){vertical(x,y,1.01,1.2,.03,metal,16);vertical(x,y,1.06,1.05,.03,dark,16);}
  box(0,1.7,1,7,7,1,C.side);for(const side of[-1,1])for(let i=0;i<14;i++){const a=(i-6.5)*.45;box(a,1.7+side*3.6,1.1,.22,.35,.08,metal,C.dim);box(side*3.6,1.7+a,1.1,.35,.22,.08,metal,C.dim);}label('RP2040',0,1.5,2.04,7);vertical(-2.6,4.25,2.05,.25,.02,C.orange,12);
  chip(3.4,-9.5,3,2,1,'QSPI');key(-4.5,-13.9,'BOOTSEL');box(-3,-6.1,1,3.2,2.5,.7,metal);label('12 MHz',-3,-6.1,1.75,4.5);
  box(-5.25,14.3,1,2.5,2,1,C.side);box(-4.9,10.5,1,2.8,2.8,1.5,'#79929e');label('2R2',-4.9,10.5,2.55,4.5);
  for(const[x,y]of[[-5,5.9],[4.8,6.1],[2.9,-5.3],[-2.6,-10.4],[3.1,11.4],[5,14.4],[-5.3,18.1],[1.9,18.8]])smd(x,y);
  const glow=power&&layers.displays&&labResult?.readings[part.id]?.led;box(-4.85,-19.2,1,1.6,.8,.45,glow?'#a3f4af':'#658c81');label('LED',-4.85,-20.7,1.1,4.5);
  for(const points of[[[-3.6,1.7],[-6.4,1.7],[-6.4,-9.5],[1.8,-9.5]],[[3.6,1.7],[6.5,1.7],[6.5,18],[8,18]],[[-3,5.4],[-3,9],[-5.2,9],[-5.2,13.3]],[[1,-1.9],[1,-6],[3.4,-6],[3.4,-8.3]]])path(points.map(([x,y])=>[x,y,1.04]),'#3b7388',.35);
  label('RASPBERRY PI',1,10,1.06,5);label('PICO',1.3,13.4,1.06,9);label('RP2040 · 3V3 I/O',1,17,1.06,5);label('SWCLK   GND   SWDIO',0,21.5,1.08,4.3);
  for(const p of def.pins.slice(0,40))label(p.name.replace('GPIO','').replace(/^GND\d+$/,'GND'),p.x<0?-5.8:5.8,p.y,1.08,3.8);
  return;
 }
 box(0,0,0,27.94,48.26,1.6,pcb,ink);
 for(const x of[-12.7,12.7])box(x,0,1.6,2.54,48.26,6.8,C.side);
 for(const p of def.pins){box(p.x,p.y,8.41,1.15,1.15,.02,metal,C.dim);box(p.x,p.y,8.45,.72,.72,.02,dark,C.dim);label(p.name.replace('GPIO','').replace(/^GND\d+$/,'GND'),p.x<0?-9.8:9.8,p.y,1.67,4.3);}
 // The WROOM PCB extends beyond the carrier at the antenna end.
 box(0,-17.42,1.6,18,25.5,.8,'#235467');box(0,-13.8,2.4,17.2,17.4,2.4,metal);label('ESPRESSIF',0,-17.2,4.84,7,dark);label('ESP-WROOM-32',0,-13.6,4.84,6,dark);label('WiFi / BT',0,-10.6,4.84,4.5,dark);
 path([[-7.5,-28.8,2.44],[-7.5,-25.6,2.44],[-4.7,-25.6,2.44],[-4.7,-28.8,2.44],[-1.9,-28.8,2.44],[-1.9,-25.6,2.44],[.9,-25.6,2.44],[.9,-28.8,2.44],[3.7,-28.8,2.44],[3.7,-25.6,2.44],[7.1,-25.6,2.44],[7.1,-29.4,2.44]],copper,1);
 for(const x of[-8.95,8.95])for(let i=0;i<14;i++)box(x,-22+i*1.27,1.65,.5,.65,.45,copper,C.dim);
 key(-6.5,7.9,'EN',!!part.reset);key(6.5,7.9,'BOOT',!!part.boot);chip(0,8,5,5,.9,'CP2102');box(-6.4,16,1.6,6.5,3.5,1.8,C.side);box(-6.4,16.5,3.4,3.4,3,.15,metal);label('AMS1117',-6.4,15,3.5,4.5);usb(1.2,21.28,1.6,1);
 for(const[x,y]of[[-4,3.2],[4,3.2],[-4.1,12],[4.8,13.2],[6.6,17.3],[-1.4,16.3]])smd(x,y);
 const glow=power&&layers.displays&&labResult?.readings[part.id]?.led;smd(6.8,20.5,1.6,.8,glow?'#f29575':'#7b5554');label('5V',6.8,18.8,1.68,4.5);label('ESP32 DEVKITC V4',0,1.5,1.68,5.5);
 for(const points of[[[-8,2],[-5.5,2],[-5.5,5.5]],[[2.6,8],[4.5,8],[4.5,17],[1.2,17],[1.2,18.8]],[[-6.4,13.8],[-6.4,11],[-9.8,11],[-9.8,-2]]])path(points.map(([x,y])=>[x,y,1.67]),'#3b7388',.4);
}

// Concrete package drawings and shared pin geometry for researched devices.
const expansionDevices=globalThis.CircuitDevices;
const physicalComponentStates=new WeakMap();let physicalSaveTimer=0;function queuePhysicalSave(){if(!physicalSaveTimer)physicalSaveTimer=setTimeout(()=>{physicalSaveTimer=0;save();},1500);}if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('pagehide',()=>{clearTimeout(physicalSaveTimer);physicalSaveTimer=0;save();});
function componentPhysicalState(p){const def=expansionDevices?.get(p.type);if(!def?.physicalInitial)return null;let value=physicalComponentStates.get(p);if(!value){value=p.physical||def.physicalInitial(p);physicalComponentStates.set(p,value);delete p.physical;}return value;}
function attachPhysicalStates(scene){for(const p of scene.parts){const original=parts.find(q=>q.id===p.id),state=original&&componentPhysicalState(original);if(state)p.physical=state;}return scene;}
const physicalSnapshot=snapshot;snapshot=()=>{const result=physicalSnapshot();result.parts=result.parts.map(p=>{const original=parts.find(q=>q.id===p.id),physical=original&&componentPhysicalState(original);return physical?{...p,physical:copy(physical)}:p;});return result;};
async function creatorDisplayClockLesson(){
  const response=await fetch('/labs/circuit/firmware/displays-clock-uno.hex');if(!response.ok)throw Error('Could not load the example program.');const hex=await response.text();checkpoint('Open wired display and clock example');setPower(false);parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];project='custom';labTitle='Uno / displays and clock';
  for(const p of[{...defaultPart('supply',-570,145),id:'PS1',value:5,maxCurrent:1},{...defaultPart('uno',-300,-275),id:'UNO1',firmwareHex:hex},{...defaultPart('max7219',-200,0),id:'DRV1'},{...defaultPart('fourdigit',180,0),id:'DSP1'},{...defaultPart('ws2812',50,-230),id:'RGB1'},{...defaultPart('ws2812',145,-230),id:'RGB2'},{...defaultPart('ds3231',-520,-70),id:'RTC1'},{...defaultPart('resistor',-180,56),id:'RSET',value:20000},{...defaultPart('resistor',-350,-56),id:'RSDA',value:4700},{...defaultPart('resistor',-230,-56),id:'RSCL',value:4700}])creatorPlace(p);
  const rail=(id,pin,r)=>creatorAutoJoin(id,pin,r),join=(a,b,c,d)=>creatorAutoJoin(a,b,c,d);
  rail('PS1','+','UP+');rail('PS1','-','UP-');rail('UNO1','5V','UP+');rail('UNO1','GND','UP-');rail('DRV1','19','UP+');rail('DRV1','4','UP-');rail('DRV1','9','UP-');rail('RSET','1','UP+');join('RSET','2','DRV1','18');for(const [pin,uno]of[['1','D11'],['12','D10'],['13','D13']])join('DRV1',pin,'UNO1',uno);
  for(const [driver,display]of[['14','11'],['16','7'],['20','4'],['23','2'],['21','1'],['15','10'],['17','5'],['22','3'],['2','12'],['11','9'],['6','8'],['7','6']])join('DRV1',driver,'DSP1',display);
  for(const id of['RGB1','RGB2']){rail(id,'VDD','UP+');rail(id,'GND','UP-');}join('UNO1','D2','RGB1','DIN');join('RGB1','DOUT','RGB2','DIN');rail('RTC1','2','UP+');for(const pin of['5','6','7','8','9','10','11','12','13','14'])rail('RTC1',pin,'UP-');join('RTC1','15','UNO1','A4');join('RTC1','16','UNO1','A5');for(const[id,uno]of[['RSDA','A4'],['RSCL','A5']]){rail(id,'1','UP+');join(id,'2','UNO1',uno);}
  selected='DSP1';panel='properties';labScope={part:'DSP1',pin:'11'};activeTool='select';camera={yaw:-.22,elevation:1.1,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();setPower(true);save();
}
function creatorOLEDLesson(record=true){if(record)checkpoint('Open Uno OLED example');setPower(false);parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];project='custom';labTitle='Uno / SSD1306 graphics';creatorPlace({...defaultPart('supply',-540,125),id:'PS1',value:5});creatorPlace({...defaultPart('uno',-300,-255),id:'UNO1',firmwareHex:globalThis.CircuitAVR.oledFirmware.hex});creatorPlace({...defaultPart('ssd1306',240,-220),id:'OLED1'});creatorAutoJoin('PS1','+','UP+');creatorAutoJoin('PS1','-','UP-');creatorAutoJoin('UNO1','5V','UP+');creatorAutoJoin('UNO1','GND','UP-');creatorAutoJoin('OLED1','VIN','UP+');creatorAutoJoin('OLED1','GND','UP-');creatorAutoJoin('UNO1','A4','OLED1','SDA');creatorAutoJoin('UNO1','A5','OLED1','SCL');selected='OLED1';panel='properties';labScope={part:'OLED1',pin:'SDA'};activeTool='select';camera={yaw:-.22,elevation:1.1,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();setPower(true);save();}
async function creatorI2CExpansionLesson(){const response=await fetch('/labs/circuit/firmware/i2c-components-uno.hex');if(!response.ok)throw Error('Could not load the example program.');const hex=await response.text();checkpoint('Open wired I²C example');setPower(false);parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];project='custom';labTitle='Uno / GPIO and EEPROM';for(const p of[{...defaultPart('supply',-540,125),id:'PS1',value:5},{...defaultPart('uno',-300,-255),id:'UNO1',firmwareHex:hex},{...defaultPart('mcp23017',-230,0),id:'GPIO1'},{...defaultPart('eeprom24',120,0),id:'MEM1'},{...defaultPart('resistor',330,-42),id:'RSDA',value:4700},{...defaultPart('resistor',450,-42),id:'RSCL',value:4700},{...defaultPart('resistor',150,42),id:'RLED',value:1000},{...defaultPart('led',270,56),id:'LED1',color:'green'}])creatorPlace(p);const rail=(id,pin,r)=>creatorAutoJoin(id,pin,r);rail('PS1','+','UP+');rail('PS1','-','UP-');rail('UNO1','5V','UP+');rail('UNO1','GND','UP-');for(const pin of['9','18'])rail('GPIO1',pin,'UP+');for(const pin of['10','15','16','17'])rail('GPIO1',pin,'UP-');rail('MEM1','8','UP+');for(const pin of['1','2','3','4','7'])rail('MEM1',pin,'UP-');for(const[id,pin,master]of[['GPIO1','13','A4'],['GPIO1','12','A5'],['MEM1','5','A4'],['MEM1','6','A5']])creatorAutoJoin(id,pin,'UNO1',master);for(const[id,master]of[['RSDA','A4'],['RSCL','A5']]){rail(id,'1','UP+');creatorAutoJoin(id,'2','UNO1',master);}creatorAutoJoin('GPIO1','21','RLED','1');creatorAutoJoin('RLED','2','LED1','A');rail('LED1','K','UP-');selected='GPIO1';panel='properties';labScope={part:'GPIO1',pin:'21'};activeTool='select';camera={yaw:-.22,elevation:1.1,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();setPower(true);save();}
if(expansionDevices){
  for(const def of expansionDevices.all()){PARTS.push({type:def.type,name:def.name,category:def.category,icon:def.icon,description:def.reference});if(def.mount==='external')EXTERNAL_PARTS.add(def.type);}
  const expansionGraph=creatorGraph;creatorGraph=()=>{const graph=expansionGraph();for(const part of parts){const def=expansionDevices.get(part.type);for(const group of def?.groups||[])for(const pin of group.slice(1))graph.join('port:'+part.id+':'+group[0],'port:'+part.id+':'+pin);}return graph;};electricalGroups=creatorGraph;
  const expansionDefault=defaultPart;defaultPart=(type,x=0,y=0)=>{const def=expansionDevices.get(type);return def?{type,x,y,r:0,...def.defaults}:expansionDefault(type,x,y);};
  const expansionFootprint=footprint;footprint=part=>{const def=expansionDevices.get(part.type);if(!def)return expansionFootprint(part);if(def.mount!=='breadboard')return[];return def.pins.map(pin=>({label:pin.name,x:pin.x*BB.unitsPerMM,y:pin.y*BB.unitsPerMM,root:pin.root.map(v=>v*BB.unitsPerMM)}));};
  const expansionPorts=externalPorts;externalPorts=part=>{const def=expansionDevices.get(part.type);return def?.mount==='external'?def.pins.map(pin=>({label:pin.name,point:local(part,pin.x*BB.unitsPerMM,pin.y*BB.unitsPerMM,pin.z*BB.unitsPerMM)})):expansionPorts(part);};
  const expansionBody=physicalBody;physicalBody=part=>{const def=expansionDevices.get(part.type);if(!def)return expansionBody(part);const b=def.body,rotated=Math.abs((part.r||0)%180)===90,u=BB.unitsPerMM,center=local(part,(b.offsetX||0)*u,(b.offsetY||0)*u,0);return{x:center[0],y:center[1],w:(rotated?b.d:b.w)*u,d:(rotated?b.w:b.d)*u,z:b.z*u,top:b.top*u};};
  const expansionPinName=pinName;pinName=(part,label)=>expansionDevices.get(part.type)?.pinNames[label]||expansionPinName(part,label);
  const expansionPinNote=pinConfigurationNote;pinConfigurationNote=part=>{const def=expansionDevices.get(part.type);return def?def.reference+'. '+(def.mount==='external'?'Use jumpers at the exact terminals. Its native terminal spacing is not forced into the breadboard grid.':'Body dimensions follow the manufacturer drawing. Exposed leads show any forming from the package root to the exact 2.54 mm hole grid.') :expansionPinNote(part);};
  const expansionFunction=creatorFunction;creatorFunction=part=>expansionDevices.get(part.type)?.function||expansionFunction(part);
  const componentOperatingTables={
    attiny85:[['Condition','Response'],['VCC connected at 2.7–5.5 V; RESET released','Firmware runs at the configured RC clock. Factory CKDIV8 starts at 1 MHz.'],['RESET LOW, reset fuse enabled','Processor held in reset; GPIO outputs release.'],['Built-in: ADC1 below / above half VCC','PB3 LOW / HIGH.'],['Built-in: Timer0 / Timer1','PB0 toggles every 128 ms; PB4 produces nominal 244 Hz PWM.'],['Built-in: EEPROM readback succeeds','PB1 HIGH. Stored EEPROM survives power loss.']],
    pico:[['Condition','Response'],['VSYS at 1.8–5.5 V, or VBUS at 5 V; GND connected','Board generates the 3.3 V rail.'],['3V3_EN LOW','On-board regulator disabled.'],['RUN LOW','Held in reset; GPIO outputs release.'],['Built-in: GP0 LOW / HIGH','GP1 HIGH / LOW, updated by a GPIO interrupt.'],['Built-in: GP26 below / above half ADC_VREF','GP22 LOW / HIGH.'],['Built-in timer','On-board GP25 LED toggles every 250 ms.']],
    esp32:[['Condition','Response'],['5V and ground connected','On-board 3.3 V regulator and 5V power LED are active.'],['Regulated 3.3 V and ground only','Processor can run; 5V power LED remains off.'],['EN LOW','Held in reset; GPIO outputs release.'],['GPIO0 LOW when reset releases','ROM download mode selected; the app is held.'],['Built-in: GPIO4 LOW / HIGH','GPIO2 LOW / HIGH; the processor sleeps between edges.']],
    encoder:[['Quarter-step','A pull-up','B pull-up'],['0','HIGH','HIGH'],['1','LOW','HIGH'],['2','LOW','LOW'],['3','HIGH','LOW']],
    relay:[['Coil state','After motion delay','COM connects to'],['Released','Release delay','NC / pin 4'],['Energized','Operate delay','NO / pin 3']],
    l293d:[['Enable','Input A','Output Y'],['LOW','Any','Released / Z'],['HIGH','LOW','Driven LOW'],['HIGH','HIGH','Driven HIGH'],['Undefined','Any','Not verified']],
    uln2003:[['Input','Collector state','Load connection'],['LOW','Released / Z','Needs external pull-up / load'],['HIGH','Sinks current','Load positive to its supply'],['COM connected','Clamp path available','Positive inductive rail']],
    lm393:[['Powered input comparison','Output transistor','With external pull-up'],['IN+ < IN−','ON / sinks','LOW'],['IN+ > IN−','Released','HIGH'],['IN+ = IN−','Indeterminate','Not verified']],
    hall:[['Magnetic field','Stored state','OUT'],['At or above operate point','ON','Sinks LOW'],['Between thresholds','Holds prior state','Holds'],['Below release point','OFF','Released; pull-up required']],
    dcmotor:[['Circuit state','Shaft response','Current response'],['Forward polarity','Forward rotation','Falls as back EMF rises'],['Reverse polarity','Brakes, then reverses','Transient reversal current'],['Blocked rotor','Stopped','High stall current'],['Power removed','Slows / regenerates','Depends on the connected flyback path']],
    stepper:[['Half-step','Blue / pink / yellow / orange','Result'],...['1000','1100','0100','0110','0010','0011','0001','1001'].map((v,i)=>[i,v+' energized','Next state advances; reverse order reverses'])],
    fuse:[['Condition','Element','Power-cycle result'],['Rated current / cool','Intact','Intact'],['Overload stress reaches threshold','Melts open','Stays open'],['Cartridge replaced','New element','Continuity restored']],
    ptc:[['Condition at 20°C','Polymer state','Response'],['At or below 0.5 A hold rating','Cool','Low resistance'],['Sustained overload','Heats / trips','High resistance limits current'],['Power removed and cooled','Recovers','Low resistance returns']],
    ap2112:[['Power / enable','Output'],['VIN 2.5–6 V, EN ≥1.5 V','3.3 V when headroom permits'],['EN ≤0.4 V','Off; 60 Ω discharge'],['EN between 0.4 and 1.5 V','Not verified'],['Short circuit','Nominal 50 mA foldback model']],
    lvc1t45:[['Supplies','DIR','Result'],['Both valid','HIGH','A input → B, driven at VCCB'],['Both valid','LOW','B input → A, driven at VCCA'],['Either rail at GND','Any','Both ports released'],['Valid rails','Undefined','Output not verified']],
    bss138:[['Low side','High side','Channel response'],['Released','Released','LV and HV rise independently'],['Pulls LOW','Released','Both LOW through MOSFET'],['Released','Pulls LOW','Body diode starts bidirectional LOW path'],['Missing rail','Any','Verified bus route unavailable']],
    mcp3008:[['Command','Input pair','Ten-bit result'],['SGL = 1, channel n','CHn − AGND','floor(1024 × input / VREF), clipped'],['SGL = 0, channel n','CHn − CH(n xor 1)','IN− must remain within ±100 mV of AGND'],['CS HIGH','None','Serial frame reset; DOUT released']],
    fourdigit:[['Terminal group','Pins','Connection'],['Segment A / B / C / D','11 / 7 / 4 / 2','Shared anodes'],['Segment E / F / G / DP','1 / 10 / 5 / 3','Shared anodes'],['Digit 1 / 2 / 3 / 4','12 / 9 / 8 / 6','Selected common cathode LOW']],
    max7219:[['Register','Address','Effect'],['Digit RAM','0x01–0x08','One byte per digit'],['Decode / intensity / scan limit','0x09 / 0x0A / 0x0B','Code-B selection / PWM / scanned digits'],['Shutdown','0x0C','0 blank, 1 normal'],['Display test','0x0F','All segments, eight digits, 31/32 duty'],['LOAD rising','Pin 12','Latch the last sixteen serial bits']],
    ws2812:[['Signal','Nominal duration','Meaning'],['HIGH then LOW','0.4 µs / 0.85 µs','Zero bit'],['HIGH then LOW','0.8 µs / 0.45 µs','One bit'],['24 bits MSB first','G7…G0, R7…R0, B7…B0','This package’s color'],['Further bits','DOUT → next DIN','Next package’s data'],['LOW >50 µs','Selected legacy version','Latch complete color frame']],
    ds3231:[['Register range','Function'],['0x00–0x06','BCD calendar and 12/24-hour format'],['0x07–0x0D','Alarm values and match masks'],['0x0E / 0x0F','Oscillator, SQW, alarm, OSF and busy controls'],['0x10','Signed aging adjustment'],['0x11–0x12','Signed temperature, 0.25 °C steps']],
    dht22:[['Signal','Duration / format'],['Power-up wait','At least 2 s'],['Host start LOW','0.8–20 ms, then release'],['Sensor response','80 µs LOW, then 80 µs HIGH'],['Zero / one HIGH','26 µs / 70 µs, each preceded by 50 µs LOW'],['40-bit frame','Humidity16 + signed temperature16 + additive checksum8']],
    ds18b20:[['Command','Value','Behavior'],['Reset','LOW ≥480 µs','Presence response'],['Read / match / skip ROM','0x33 / 0x55 / 0xCC','Device selection'],['Search / alarm search ROM','0xF0 / 0xEC','Bit / complement / branch slots'],['Convert temperature','0x44','93.75–750 ms at 9–12 bits'],['Read scratchpad','0xBE','Nine bytes including CRC-8'],['Write / copy / recall','0x4E / 0x48 / 0xB8','Alarm/resolution configuration and EEPROM']]
  };
  const componentPartTable=creatorPartTable;creatorPartTable=part=>componentOperatingTables[part.type]||(part.type==='keypad'?[['Key','Row pin','Column pin'],...expansionDevices.get('keypad').keyLabels.map((name,i)=>[name,'R'+(1+Math.floor(i/4)),'C'+(1+i%4)])]:componentPartTable(part));
  const expansionStatus=creatorStatus;creatorStatus=part=>expansionDevices.get(part.type)?'Datasheet-backed educational electrical model':expansionStatus(part);
  function expansionDrawing(part){
    const u=BB.unitsPerMM,q=(x,y,z)=>local(part,x*u,y*u,z*u),stroke=selected===part.id?C.orange:C.ink;
    const box=(x,y,z,w,d,h,fill=C.top,color=stroke)=>localBox(part,x*u,y*u,z*u,w*u,d*u,h*u,fill,color);
    const path=(points,color=stroke,width=.7)=>line(points.map(p=>q(...p)),color,width);
    const polygon=(points,fill=C.top,color=stroke,width=.7)=>face(points.map(p=>q(...p)),fill,color,width);
    const label=(text,x,y,z,size=8,color=C.ink)=>{text3(text,q(x,y,z),color,size);sceneCommands.at(-1).worldFontSize=size*.13*u;};
    const ring=(cx,cy,cz,rx,rz,fill=C.top,color=stroke)=>polygon(Array.from({length:32},(_,i)=>[cx+rx*Math.cos(i*tau/32),cy,cz+rz*Math.sin(i*tau/32)]),fill,color,.55);
    const vertical=(x,y,z,r,h,fill=C.top,n=24)=>{const top=[],bottom=[];for(let i=0;i<n;i++){const a=i*tau/n;top.push([x+r*Math.cos(a),y+r*Math.sin(a),z+h]);bottom.push([x+r*Math.cos(a),y+r*Math.sin(a),z]);}polygon(bottom,fill,C.dim,.35);for(let i=0;i<n;i++)polygon([bottom[i],bottom[(i+1)%n],top[(i+1)%n],top[i]],fill,C.dim,.35);polygon(top,fill,stroke,.65);};
    const def=expansionDevices.get(part.type);
    if(part.type==='pico'||part.type==='esp32'){drawControllerBoard(part,def,{box,path,polygon,label,vertical});return;}
    if(def.package==='SOIC-16W'){
      box(0,0,.2,10.3,7.5,2.4,C.side);for(const p of def.pins){const sign=Math.sign(p.y);path([[p.x,sign*3.75,1.1],[p.x,sign*4.3,1.1],[p.x,sign*4.7,.15],[p.x,p.y,.15]],'#b0c0c5',.8);box(p.x,p.y,.08,.45,.65,.15,'#b7c6ca');}vertical(-3.9,2.7,2.62,.34,.02,C.orange,16);label('DS3231S',0,0,2.65,7);label('MAXIM',0,-2,2.65,5);return;
    }
    if(part.type==='fourdigit'){
      box(0,0,4,50.4,19,8.1,'#9bb0b9');box(0,0,12.1,49.6,18.2,.08,'#244355');
      const shapes=[[[ -3.5,-7.1],[3.6,-7.1],[4.1,-6.5],[3.3,-5.9],[-3.1,-5.9],[-3.8,-6.5]],[[4.2,-6.3],[4.8,-5.7],[4.3,-.8],[3.6,-.2],[3.1,-.9],[3.6,-5.7]],[[3.5,.2],[4.1,.8],[3.6,5.9],[2.9,6.5],[2.4,5.9],[2.9,.8]],[[-4.9,6.5],[-4.2,5.9],[2.2,5.9],[2.8,6.5],[2.1,7.1],[-4.4,7.1]],[[-5.3,.8],[-4.6,.2],[-4.1,.8],[-4.6,5.8],[-5.3,6.4],[-5.8,5.8]],[[-4.6,-6.4],[-4,-5.8],[-4.5,-.9],[-5.2,-.3],[-5.7,-.9],[-5.2,-5.8]],[[-4.8,0],[-4.1,-.6],[2.8,-.6],[3.4,0],[2.7,.6],[-4.2,.6]]],currents=labResult?.readings[part.id]?.segmentCurrents||[];
      for(let digit=0;digit<4;digit++){const x=(digit-1.5)*12.6;for(let seg=0;seg<8;seg++){const brightness=power&&layers.displays?clamp((currents[digit*8+seg]||0)/.006,0,1):0,fill=brightness>.005?'rgb('+Math.round(119+136*brightness)+','+Math.round(97-15*brightness)+','+Math.round(104-40*brightness)+')':'#607887';if(seg<7)polygon(shapes[seg].map(([a,b])=>[x+a,b,12.2]),fill,brightness>.05?'#e6977d':C.dim,.35);else vertical(x+5,6.35,12.18,.75,.04,fill,16);}}
      for(const y of[-1.8,1.8])vertical(0,y,12.19,.55,.02,'#536c7b',12);label('CC56-12EWA',0,-9.3,12.23,5);return;
    }
    if(part.type==='ws2812'){
      const outline=[[-2.5,-2.5],[2.5,-2.5],[2.5,1.8],[1.8,2.5],[-2.5,2.5]];
      polygon(outline.map(([x,y])=>[x,y,1.6]),'#b9c6c9');for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];polygon([[...a,0],[...b,0],[...b,1.6],[...a,1.6]],'#a9bcc3',C.dim,.4);}for(const p of def.pins)box(p.x,p.y,.05,.45,1,.15,'#c5b58c');vertical(0,0,1.62,2.12,.02,'#6c8490',32);vertical(0,0,1.65,1.85,.02,'#b7c7cb',32);box(-.25,.45,1.68,1.1,.85,.03,'#294352');const rgb=labResult?.readings[part.id]?.rgb||[0,0,0];for(let i=0;i<3;i++){const x=[-.9,0,.9][i],y=-.6,b=power&&layers.displays?rgb[i]/255:0,color=b?['rgb('+Math.round(110+145*b)+',75,64)','rgb(68,'+Math.round(120+135*b)+',115)','rgb(76,124,'+Math.round(130+125*b)+')'][i]:'#88999b';box(x,y,1.69,.5,.55,.04,color,C.dim);path([[x,y,1.74],[x+.1,-1.1,1.82],[x<0?-1.7:1.7,x<0?-1.3:1.3,1.7]],'#c0aa73',.3);}return;
    }
    if(part.type==='bss138'){
      box(0,0,0,15.24,12.7,1.6,'#1d4b64');
      for(const y of[-5.08,5.08])box(0,y,1.6,15.24,2.54,2.5,C.side);
      for(const p of def.pins){box(p.x,p.y,4.1,.64,.64,2,'#bdb18d');label(p.name.replace(/GND\d/,'GND'),p.x,p.y>0?3.1:-3.1,1.68,4.3);}
      const transistors=[[-5.6642,.0762],[-1.8034,.0762],[1.9812,.0762],[5.7404,.0762]];
      for(const[x,y]of transistors){box(x,y,1.6,1.3,2.9,1.05,C.side);for(const[dx,dy]of[[-.95,-.95],[-.95,.95],[.95,0]])box(x+dx,y+dy,1.65,.8,.35,.2,'#a3b6bb');}
      for(const[x,y]of[[-5.6642,-2.5908],[-1.778,-2.6162],[1.9812,-2.6416],[5.6388,-2.6416],[-5.6134,2.6162],[-1.905,2.6416],[1.8034,2.6416],[5.6134,2.6416]]){box(x,y,1.6,1.6,.8,.45,C.side);for(const dx of[-.65,.65])box(x+dx,y,1.6,.3,.85,.48,'#a9b9bd');}
      for(const[i,[x,y]]of transistors.entries()){const px=[-6.35,-3.81,3.81,6.35][i];path([[px,-3.8,1.64],[px,-2.6,1.64],[x,-2.6,1.64],[x-.95,y-.95,1.64]],'#47758a',.35);path([[px,3.8,1.64],[px,2.6,1.64],[x,2.6,1.64],[x+.95,y,1.64]],'#47758a',.35);}
      label('LV ⇄ HV',0,-.8,2.72,5);return;
    }
    if(part.type==='dht22'){
      const outline=[[-7.5,3],[7.5,3],[7.5,25],[5,28],[-5,28],[-7.5,25]];
      for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];polygon([[a[0],-3.5,a[1]],[b[0],-3.5,b[1]],[b[0],3.5,b[1]],[a[0],3.5,a[1]]],'#b7c4c7',C.dim,.5);}
      for(const y of[-3.5,3.5]){
        const rect=(left,right,bottom,top,fill)=>polygon([[left,y,bottom],[right,y,bottom],[right,y,top],[left,y,top]],fill,C.dim,.3);
        rect(-7.5,7.5,3,8,'#bac6c8');
        // Apertures and plastic share a tiled surface, so the retained Canvas
        // painter cannot cover lower vents with a single tall housing polygon.
        for(let row=0;row<6;row++){const z=8+row*2.25;let left=-7.5;for(let col=0;col<3;col++){const x=(col-1)*4.1;rect(left,x-1.65,z,z+1.3,'#bac6c8');rect(x-1.65,x+1.65,z,z+1.3,'#193747');left=x+1.65;}rect(left,7.5,z,z+1.3,'#bac6c8');rect(-7.5,7.5,z+1.3,z+2.25,'#bac6c8');}
        rect(-7.5,7.5,21.5,23.3,'#bac6c8');
        // Tile around the real mounting eye instead of painting a dark disk
        // over an overlapping full-height face.
        const center=25.1,radius=1.5;
        for(let i=0;i<24;i++){const a=i*tau/24,b=(i+1)*tau/24,inner=t=>[radius*Math.cos(t),y,center+radius*Math.sin(t)],outer=t=>{const dx=Math.cos(t),dz=Math.sin(t),scale=Math.min(7.5/Math.max(1e-9,Math.abs(dx)),(dz>0?2.9:1.8)/Math.max(1e-9,Math.abs(dz)),dz>0?(34-center)/(dz+1.2*Math.abs(dx)):Infinity);return[dx*scale,y,center+dz*scale];};polygon([inner(a),inner(b),outer(b),outer(a)],'#bac6c8',C.dim,.3);}
        polygon(Array.from({length:24},(_,i)=>[radius*Math.cos(i*tau/24),y,center+radius*Math.sin(i*tau/24)]),'#112a3a',C.dim,.4);
      }
      label('AM2302',0,0,28.05,7,'#294a5b');return;
    }
    if(part.type==='hcsr04'){box(0,0,0,45,20,1.6,'#1b4b67');for(const x of[-13,13]){vertical(x,-1,1.6,8,12.6,'#8c9da4',32);vertical(x,-1,14.2,7.55,.8,'#b5bfc3',32);vertical(x,-1,15.02,6.7,.02,'#3c5260',32);for(let i=-5;i<=5;i++){const y=i*1.05,l=Math.sqrt(Math.max(0,6.6**2-y*y));path([[x-l,y-1,15.05],[x+l,y-1,15.05]],'#a3b0b4',.35);path([[x+y,-1-l,15.06],[x+y,-1+l,15.06]],'#82969e',.35);}}box(0,9.4,1.6,10.16,2.54,2.54,C.side);for(const p of def.pins)path([[p.x,9.4,4.1],[p.x,12.4,4.1],[p.x,15,2.6]],'#b2b394',1);for(const[x,y,w]of[[-10,2,8],[1,0,8],[12,2,8]]){box(x,y,-1.2,w,3.9,1.1,C.side);for(let i=0;i<7;i++)for(const dy of[-2.5,2.5])box(x+(i-3)*1.27,y+dy,-.4,.4,1,.25,'#a6b7ba');}label('HC-SR04',0,4.5,1.68,9);for(let i=0;i<4;i++)label(['VCC','TRIG','ECHO','GND'][i],(i-1.5)*2.54,7.3,1.68,4);label('T',-13,-1,15.1,7);label('R',13,-1,15.1,7);return;}
    if(part.type==='pir'){box(0,0,0,32.3,24.7,1.6,'#225646');vertical(0,0,1.6,4.65,5.1,'#9aadb2',24);vertical(0,0,6.7,11.5,.8,'#a6b7bd',32);vertical(0,0,7.5,11.5,6,'#b6c2c5',32);const point=(latitude,longitude)=>[11.5*Math.cos(latitude)*Math.cos(longitude),11.5*Math.cos(latitude)*Math.sin(longitude),13.5+11.5*Math.sin(latitude)];for(let j=0;j<8;j++)for(let i=0;i<32;i++){const a=j*Math.PI/16,b=i*tau/32;polygon([point(a,b),point(a,b+tau/32),point(a+Math.PI/16,b+tau/32),point(a+Math.PI/16,b)],'#b4c1c5','#6d8c9b',.35);}for(const x of[-8,8]){box(x,8,-5.1,6.5,5,5.1,'#c08b50');vertical(x,8,-5.15,2.1,.02,'#b6b4a7');path([[x-1.4,8,-5.17],[x+1.4,8,-5.17]],'#475b64',.75);}box(0,-4,-1.6,9.9,3.9,1.6,C.side);for(let i=0;i<8;i++)for(const y of[-6.55,-1.45])box((i-3.5)*1.27,y,-.5,.4,1,.25,'#9db0b6');box(0,10,-3.5,7.62,2.54,2.5,C.side);for(const p of def.pins)box(p.x,p.y,-5.5,.64,.64,2,'#b8b19a');box(-12,-7,-2.5,2.54,5.08,2.5,C.side);for(const y of[-8.27,-5.73])box(-12,y,-4,.64,.64,1.5,'#afa98b');label('HC-SR501',0,-10.4,1.69,6);return;}
    if(part.type==='irreceiver'){box(0,-.55,3,5,3.7,6.95,C.side);const lens=(a,b)=>[2.2*Math.cos(a)*Math.cos(b),1.3+1.1*Math.sin(a),6.475+2.6*Math.cos(a)*Math.sin(b)];for(let j=0;j<8;j++)for(let i=0;i<24;i++){const a=j*Math.PI/16,b=i*tau/24;polygon([lens(a,b),lens(a,b+tau/24),lens(a+Math.PI/16,b+tau/24),lens(a+Math.PI/16,b)],'#1b3749',C.dim,.35);}label('38438',0,.6,9.98,6);return;}
    if(part.type==='tcrt5000'){box(0,0,3.5,10.2,5.8,5.3,C.side);for(const x of[-5.3,5.3]){box(x,0,5,.7,3,2.3,C.side);box(x,0,4.5,1.3,1,1,C.side);}for(const[x,fill]of[[-2.5,'#172c3d'],[2.5,'#8499a4']]){vertical(x,0,8.8,1.25,.5,fill,20);const p=(a,b)=>[x+1.25*Math.cos(a)*Math.cos(b),1.25*Math.cos(a)*Math.sin(b),9.3+1.2*Math.sin(a)];for(let j=0;j<5;j++)for(let i=0;i<20;i++){const a=j*Math.PI/10,b=i*tau/20;polygon([p(a,b),p(a,b+tau/20),p(a+Math.PI/10,b+tau/20),p(a+Math.PI/10,b)],fill,C.dim,.3);}}for(const p of def.pins)path([[p.x,p.y,0],[p.x,p.y,3.5]],'#a1b3bb',.9);label('TCRT5000',0,2,8.86,5);return;}
    if(part.type==='bme280'){box(0,0,0,17.78,19.05,1.6,'#1b4562');for(const x of[-6.35,6.35]){vertical(x,-6.985,1.6,1.5,.03,'#8ca3aa');vertical(x,-6.985,1.64,1,.02,'#071a2b');}box(0,-2.921,1.6,2.5,2.5,.93,'#a8b2b0');vertical(.55,-3.4,2.54,.42,.015,'#152d3c',16);box(-6.477,.508,1.6,2.9,1.6,1,C.side);for(const[x,y]of[[-.762,3.175],[5.207,2.794]]){box(x,y,1.6,2.9,1.6,1,C.side);for(const dx of[-.95,0,.95])box(x+dx,y+.95,1.65,.35,.8,.2,'#98aeb7');}for(const[x,y]of[[5.207,0],[-.762,.508],[-3.683,-1.524],[-3.683,2.921],[2.032,2.921],[-6.2,-2.5],[-6.2,3.1]]){box(x,y,1.6,2,1.2,.55,C.side);for(const dx of[-.85,.85])box(x+dx,y,1.6,.3,1.2,.58,'#a3b1b5');}box(0,6.985,1.6,17.78,2.54,2.5,C.side);for(const p of def.pins){box(p.x,p.y,4.1,.64,.64,2,'#b8b09a');label(p.name,p.x,5.05,1.67,4.5);}for(const points of[[[-6,1.5],[-5,1.5],[-5,5.5]],[[0,-1.4],[0,0],[2,0],[2,5.5]],[[1.5,-3],[5,-3],[5,1.5],[7.6,1.5],[7.6,5.5]]])path(points.map(([x,y])=>[x,y,1.64]),'#3d6c7e',.45);label('BME280',0,-5.4,1.68,8);label('ADAFRUIT REV B',0,-8.3,1.68,5);return;}
    if(part.type==='sht40'){
      box(0,0,0,25.4,17.78,1.6,'#17405a');for(const x of[-10.16,10.16])for(const y of[-6.35,6.35]){vertical(x,y,1.6,1.8,.025,'#819a9e');vertical(x,y,1.64,1.25,.02,'#071a2b');}
      path([[-2.286,1.778,1.65],[-2.286,-2.667,1.65],[2.286,-2.667,1.65],[2.286,1.778,1.65]],'#061b2c',2.2);box(0,0,1.6,2.5,2.5,.9,'#9caaa9');vertical(.45,-.35,2.51,.48,.025,'#152e3e',16);box(-4.826,-.635,1.6,2.9,1.6,1.1,C.side);for(let i=0;i<5;i++)box(-5.776+(i%3)*.95,-.635+(i<3?.95:-.95),1.65,.35,.8,.2,'#a6b6bb');box(4.382,2.794,1.6,1.3,2.1,.6,C.side);box(4.826,-2.54,1.6,3.2,1.6,.5,C.side);for(const[x,y]of[[-5.08,2.794],[-4.699,-3.937],[-1.651,3.302]]){box(x,y,1.6,2,1.2,.65,'#b2a08b');for(const dx of[-.85,.85])box(x+dx,y,1.61,.32,1.25,.68,'#9daeb2');}
      for(let side=0;side<2;side++){const x=side?10.033:-10.033;box(x,0,1.6,4.1,6.2,2.9,'#b8afa0');polygon([[x+(side?2.06:-2.06),-2.3,2],[x+(side?2.06:-2.06),2.3,2],[x+(side?2.06:-2.06),2.3,3.9],[x+(side?2.06:-2.06),-2.3,3.9]],'#183044',C.dim,.5);for(let i=0;i<4;i++){const y=(side?-1:1)*(i-1.5);path([[side?12.1:-12.1,y,3],[side?11.2:-11.2,y,3]],'#b3bba0',.7);}}
      box(0,6.35,1.6,12.7,2.54,2.5,C.side);for(const p of def.pins.slice(0,5)){box(p.x,p.y,4.1,.64,.64,2,'#b7b19b');label(p.name,p.x,4.3,1.67,5);}
      for(const points of[[[-3.5,0],[-5,0],[-5,4.1],[0,4.1],[0,5.05]],[[3.5,0],[6,0],[6,3.5],[4.9,3.5],[4.9,5.05]],[[-1,1.6],[-1,3.2],[-2.5,3.2],[-2.5,5.05]]])path(points.map(([x,y])=>[x,y,1.64]),'#3c697a',.4);label('SHT40',0,-5.8,1.68,9);label('ADAFRUIT',0,-7.6,1.68,5);return;
    }
    if(def.package==='SOT-23-6'){box(0,0,.15,2.9,1.6,1.15,C.side);for(const p of def.pins){box(p.x,p.y<0?-.98:.98,.08,.32,.85,.18,'#a9babf');box(p.x,p.y,.05,.32,.45,.22,'#a9babf');}vertical(-.95,.45,1.31,.14,.02,C.orange,12);label(def.marking,.25,0,1.34,5);return;}
    if(part.type==='battery'){
      box(0,0,0,26.5,17.5,45.4,'#8ba0ab');box(0,0,45.4,26.3,17.3,1,C.side);for(const x of[-13.2,13.2])path([[x,-8.5,1],[x,8.5,1],[x,8.5,44.8],[x,-8.5,44.8],[x,-8.5,1]],C.dim,.6);vertical(-6.35,0,46.4,3.1,2.1,'#afc0c5');vertical(-6.35,0,48.51,2.2,.02,C.side);vertical(6.35,0,46.4,4.1,2.1,'#a9bdc4',6);vertical(6.35,0,48.51,3.1,.02,C.side,6);label('+',-6.35,-5,46.6,12,C.orange);label('−',6.35,-5,46.6,12);label('ENERGIZER',0,-8.82,32,10);label('MAX',0,-8.82,23,10);polygon([[-11,-8.76,8],[11,-8.76,8],[11,-8.76,38],[-11,-8.76,38]],'#153349',C.dim);label('9V',0,-8.82,13,12);return;
    }
    if(def.package==='SOT-25'){
      box(0,0,.25,2.9,1.6,1.05,C.side);for(const p of def.pins){box(p.x,p.y<0?-1:1,.05,.4,.8,.2,'#b0c1c7');box(p.x,p.y,.05,.4,.6,.25,'#afc0c5');}vertical(-.95,.45,1.31,.17,.02,C.orange,12);label('3V3',.25,0,1.34,5);return;
    }
    if(part.type==='fuse'){
      const glassStart=sceneCommands.length;alongX(0,0,2.6,20,2.6,2.6,'#284c61',32);for(let i=glassStart;i<sceneCommands.length;i++)if(sceneCommands[i].kind==='face'||sceneCommands[i].type==='face')sceneCommands[i].alpha=.24;for(const x of[-8.5,8.5])alongX(x,0,2.6,3,2.61,2.61,'#a0b3bd',32);const blown=labResult?.readings[part.id]?.blown;path([[-7,0,2.6],[blown?-1.3:0,0,2.6]],blown?C.dim:C.ink,.6);path([[blown?1.3:0,0,2.6],[7,0,2.6]],blown?C.dim:C.ink,.6);label('F 0.5A',0,0,5.25,7);return;
    }
    if(part.type==='ptc'){
      const outline=[[-3.95,3],[-3.95,12.75],[-3.6,15],[-2.5,16.7],[2.5,16.7],[3.6,15],[3.95,12.75],[3.95,3]];for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];polygon([[a[0],-1.5,a[1]],[b[0],-1.5,b[1]],[b[0],1.5,b[1]],[a[0],1.5,a[1]]],'#af955a',C.dim,.4);}for(const y of[-1.5,1.5])polygon(outline.map(([x,z])=>[x,y,z]),labResult?.readings[part.id]?.tripped?'#b68b55':'#bba361',stroke);label('X50',0,0,16.8,7);return;
    }
    function alongX(x,y,z,length,ry,rz,fill=C.top,n=28){const cross=(x,a)=>[x,y+ry*Math.cos(a),z+rz*Math.sin(a)];for(let i=0;i<n;i++)polygon([cross(x-length/2,i*tau/n),cross(x+length/2,i*tau/n),cross(x+length/2,(i+1)*tau/n),cross(x-length/2,(i+1)*tau/n)],fill,C.dim,.4);for(const end of[x-length/2,x+length/2])polygon(Array.from({length:n},(_,i)=>cross(end,i*tau/n)),fill,stroke,.6);};
    if(part.type==='dcmotor'){
      const cross=(x,a)=>[x,10.05*Math.cos(a),7.55+clamp(10.05*Math.sin(a),-7.55,7.55)];for(let i=0;i<32;i++)polygon([cross(-15,i*tau/32),cross(10,i*tau/32),cross(10,(i+1)*tau/32),cross(-15,(i+1)*tau/32)],'#8096a1',C.dim,.45);for(const x of[-15,10])polygon(Array.from({length:32},(_,i)=>cross(x,i*tau/32)),'#8fa5ad');alongX(-16.25,0,7.55,2.5,9.6,7.1,'#293f4a');alongX(10.75,0,7.55,1.5,5,5,'#8ca2ad');alongX(15.75,0,7.55,8.5,1,1,'#bcc7ca');for(const y of[-5,5]){box(-17.5,y,6.4,1,2.5,1.2,'#b3aa80');path([[-18,y,7],[-17.5,y,7]],C.ink,1);}for(const y of[-6,6])polygon([[10.03,y-1,4.6],[10.03,y+1,4.6],[10.03,y+1,6.1],[10.03,y-1,6.1]],'#182c3d',C.dim);label('FA-130RA',-4,0,15.16,8,'#163044');label('MABUCHI',-4,3,15.16,6,'#163044');const a=labResult?.readings[part.id]?.angle||0;path([[20.04,0,7.55],[20.04,Math.cos(a),7.55+Math.sin(a)]],C.orange,1.2);return;
    }
    if(part.type==='relay'){
      box(0,0,3.5,22.5,16.5,19,C.side);box(0,0,3.3,22.5,16.5,.5,'#355364');for(const p of def.pins)box(p.x,p.y,0,1.2,.4,3.5,'#b5c2c7');label('OMRON',0,-4,22.6,10);label('G5LE-1',0,0,22.6,11);label('DC5   SPDT',0,4,22.6,8);if(layers.xray){alongX(-5,0,12,6,4.8,4.8,'#9d8060');path([[-1,0,16],[5,labResult?.readings[part.id]?.closed?-4:4,16]],C.orange,1.2);}return;
    }
    if(part.type==='solenoid'){
      box(-2,0,0,20,11,1,'#95a8b0');for(const x of[-11.5,7.5])box(x,0,0,1,11,12,'#a5b5ba');alongX(-2,0,6,17,4.8,4.8,'#9a795c');for(let i=0;i<28;i++)path(Array.from({length:25},(_,j)=>[-9+i*.52,4.84*Math.cos(j*tau/24),6+4.84*Math.sin(j*tau/24)]),'#b2946e',.35);const strokeMm=labResult?.readings[part.id]?.position||0;alongX(10.5-strokeMm,0,6,13,2,2,'#aabcc3');alongX(17.1-strokeMm,0,6,.6,2.7,2.7,'#afc0c6');const spring=[];for(let i=0;i<=180;i++){const t=i/180,a=t*tau*9;spring.push([8+t*(5-strokeMm),2.65*Math.cos(a),6+2.65*Math.sin(a)]);}path(spring,'#adbbc2',.6);for(const p of def.pins)path([[-10,p.y,3],[-14,p.y,3],[p.x,p.y,p.z]],p.name==='1'?C.orange:C.blue,1.2);label('5V / 4.5 Ω',-2,0,11.1,7);return;
    }
    if(part.type==='stepper'){
      vertical(0,0,0,14,15,'#788f9d',40);box(0,10,0,14.6,14,15,'#205b76');vertical(0,0,15,14,4,'#a7b7bb',40);box(0,0,18,35,7,1,'#99adb5');for(const x of[-17.5,17.5]){vertical(x,0,18,3.5,1,'#99adb5');vertical(x,0,19.04,2.1,.02,'#071a2b');}vertical(0,-8,19,4.5,1.5,'#92a8b1');const a=labResult?.readings[part.id]?.angle||0,shaft=[],base=[];for(let i=0;i<32;i++){const t=i*tau/32,x=clamp(2.5*Math.cos(t),-1.5,1.5),y=2.5*Math.sin(t);for(const [list,z]of[[base,20.5],[shaft,29]])list.push([x*Math.cos(a)-y*Math.sin(a),-8+x*Math.sin(a)+y*Math.cos(a),z]);}for(let i=0;i<32;i++)polygon([base[i],base[(i+1)%32],shaft[(i+1)%32],shaft[i]],'#afc0c5',C.dim,.35);polygon(shaft,'#bdcacc');box(0,20,0,15.1,5,5,'#b5c3c7');const colors=['#6e96c5','#c39fb1','#c4b45d','#d79a64','#bf8178'];for(const [i,p]of def.pins.entries()){path([[p.x,15,3],[p.x,18,3],[p.x,p.y,p.z]],colors[i],1.1);box(p.x,p.y,p.z-.5,.7,1,1,'#8e9e9f');}label('28BYJ-48 / 5V',0,6,19.1,7,'#1b384a');return;
    }
    if(part.type==='ssd1306'){
      const outline=[[-14.605,-13.335],[-12.065,-15.875],[-9.525,-13.335],[-9.525,-10.795],[9.525,-10.795],[9.525,-13.335],[12.065,-15.875],[14.605,-13.335],[14.605,13.335],[12.065,15.875],[-12.065,15.875],[-14.605,13.335]];for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];polygon([[...a,0],[...b,0],[...b,1.6],[...a,1.6]],'#1a4c61',C.dim,.5);}polygon(outline.map(p=>[...p,1.6]),'#19465b');for(const x of[-12.065,12.065])for(const y of[-13.335,13.335]){vertical(x,y,1.62,1.8,.04,'#829ba5');vertical(x,y,1.68,1.2,.04,'#071a2b');}box(0,-3.302,1.6,26.6,19,1.4,'#163247');box(0,-3.302,3,25.8,18.2,.4,'#071422');box(0,9,1.7,15,3.2,.4,'#796b50');for(let i=0;i<30;i++)path([[-7.2+i*.49,7.6,2.15],[-7.2+i*.49,10.5,2.15]],'#b69f70',.3);
      box(0,13.335,1.6,20.32,2.54,2.5,C.side);for(const p of def.pins.filter(p=>!p.name.startsWith('Q'))){box(p.x,p.y,4.1,.64,.64,2.1,'#c7b987');label(p.name,p.x,10.8,2.2,5);}for(const x of[-12.065,12.065]){box(x,.635,-2.8,4,5.8,2.8,'#bac4c5');box(x,.635,-2.4,4.05,4.2,1.4,'#27465a');}label('128×64 / SSD1306',0,-11.5,3.5,7);
      const r=labResult?.readings[part.id],pixels=r?.pixels||[],dx=21.7/128,dy=11.2/64,color='#b5eeff';if(layers.displays&&r?.on)for(let y=0;y<64;y++){let start=-1;for(let x=0;x<=128;x++){const on=x<128&&!!(pixels[Math.floor(y/8)*128+x]&(1<<(y%8)));if(on&&start<0)start=x;if(!on&&start>=0){const left=-10.85+start*dx,right=-10.85+x*dx,top=-8.9+y*dy;polygon([[left,top,3.43],[right-.025,top,3.43],[right-.025,top+dy-.025,3.43],[left,top+dy-.025,3.43]],color,color,.1);start=-1;}}}return;
    }
    if(def.package==='TO-220'){
      const plate=[[-5.27,3],[-5.27,23.4],[5.27,23.4],[5.27,3]];polygon(plate.map(([x,z])=>[x,1.5,z]),'#839aa5',C.dim);polygon(plate.map(([x,z])=>[x,2.7,z]),'#9aadb4',stroke);for(let i=0;i<plate.length;i++){const a=plate[i],b=plate[(i+1)%plate.length];polygon([[a[0],1.5,a[1]],[b[0],1.5,b[1]],[b[0],2.7,b[1]],[a[0],2.7,a[1]]],'#718b9b',C.dim,.5);}ring(0,2.73,19.4,1.85,1.85,'#071a2b',C.dim);box(0,-.6,4.8,10.1,4.1,10.5,C.side);for(const [i,x]of[-2.54,0,2.54].entries()){box(x,0,0,1.02,.6,4.8,'#b2c0c6',C.dim);label(def.pins[i].name,x,-2.7,7,6);}label(def.marking,0,0,15.35,8);label(part.type==='powernmos'?'INFINEON':part.type==='l7805'?'ST':'TI',0,1,15.35,5);return;
    }
    if(def.package?.startsWith('DIP-')){
      const w=def.body.w/2,d=def.body.d/2,bottom=def.body.z,top=def.body.top,fill=part.type==='opto'?'#a6b4b6':C.side,outline=[[-w,-d],[w,-d],[w,d],[-w,d]];for(let i=0;i<=16;i++){const a=Math.PI/2-i*Math.PI/16;outline.push([-w+Math.cos(a),Math.sin(a)]);}for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];polygon([[a[0],a[1],bottom],[b[0],b[1],bottom],[b[0],b[1],top],[a[0],a[1],top]],fill,C.dim,.5);}polygon(outline.map(([x,y])=>[x,y,top]),fill,stroke,.75);polygon(Array.from({length:16},(_,i)=>[-w+1.1+.32*Math.cos(i*tau/16),d-1+.32*Math.sin(i*tau/16),top+.02]),C.orange,C.dim,.4);label(def.marking,0,.8,top+.03,9,part.type==='opto'?'#173044':C.ink);label(part.type==='opto'?'VISHAY':(def.brand||'TI'),1,-1.5,top+.03,6,part.type==='opto'?'#173044':C.ink);return;
    }
    if(part.type==='encoder'){
      box(0,0,.4,11.7,12,6.5,C.side);box(0,0,6.9,11.7,12,.6,'#8199a6');for(const x of[-5.7,5.7]){box(x,0,.5,.5,7,7,'#9daeb4');box(x,0,0,1.3,2,.5,'#9daeb4');}vertical(0,0,7.5,3.5,4.5,'#8ca1ae');vertical(0,0,12,3,12.5-expansionDevices.value(part,'pressed',0)*.5,'#a4b4ba');const phase=labResult?.readings[part.id]?.phase??0,angle=phase*tau/60;path([[0,0,24.6],[2.7*Math.cos(angle),2.7*Math.sin(angle),24.6]],C.orange,1.5);for(const p of def.pins){box(p.x,p.y,.6,.7,2,.4,'#c2cbce');label(p.name,p.x,p.y>0?5:-5,7.7,6);}label('EC11E',0,-4,7.6,7);return;
    }
    if(part.type==='joystick'){
      box(0,0,0,38.1,38.1,1.6,'#16485d');for(const x of[-15.24,15.24])for(const y of[-15.24,15.24]){vertical(x,y,1.61,1.8,.05,C.dim);vertical(x,y,1.68,1.2,.05,'#071a2b');}box(0,0,1.6,19,19,8,'#81949b');box(-11,0,2,4,13,8,'#23706d');box(0,-11,2,13,4,8,'#23706d');const dx=(expansionDevices.value(part,'axisX',.5)-.5)*9,dy=(expansionDevices.value(part,'axisY',.5)-.5)*9;vertical(dx,dy,9.6,2.6,10,C.top);vertical(dx,dy,19.6,11,6,C.side,32);vertical(dx,dy,25.6,10,6.15,'#253f50',32);for(const r of[4,7,9])path(Array.from({length:33},(_,i)=>[dx+r*Math.cos(i*tau/32),dy+r*Math.sin(i*tau/32),31.8]),C.dim,.5);box(0,16.51,1.6,12.7,2.54,2.5,C.side);for(const p of def.pins){box(p.x,p.y,4.1,.64,.64,2,'#c2b57f');label(p.name,p.x,13.4,1.7,5);}label('ANALOG THUMB JOYSTICK',0,-16,1.7,7);return;
    }
    if(part.type==='keypad'){
      box(0,0,0,69,65.5,2.2,C.side);box(0,0,2.2,66,62.5,1,'#193c51');for(let i=0;i<16;i++){const x=(i%4-1.5)*15.5,y=(Math.floor(i/4)-1.5)*14.4,down=part.keys&(1<<i);box(x,y,3.2,13,12.4,down?4.8:6.5,down?'#996c39':'#9baeb8');label(def.keyLabels[i],x,y,down?8.1:9.8,13,'#153145');}box(0,31.25,1.8,20.32,2.54,2.5,C.side);for(const p of def.pins){box(p.x,p.y,4.3,.64,.64,2,'#c2b57f');label(p.name,p.x,28.8,3.3,5);}return;
    }
    if(part.type==='tilt'){
      vertical(0,0,0,2.5,23.5,'#8da0aa',32);vertical(0,0,0,2.5,1,'#29485c');vertical(0,0,22.5,2.5,1,'#778d9b');for(const p of def.pins)box(p.x,0,-1,.5,.5,1,'#bcc5c8');if(layers.xray){vertical(0,0,part.tilt<45?1.5:18,1.8,3.6,C.orange);}label('BALL',0,0,23.6,6);return;
    }
    if(def.package==='SIP-hall'){
      const a=[[-2.045,-.76],[2.045,-.76],[2.045,.35],[1.63,.76],[-1.63,.76],[-2.045,.35]];for(let i=0;i<a.length;i++){const p=a[i],n=a[(i+1)%a.length];polygon([[...p,3],[...n,3],[...n,6.02],[...p,6.02]],C.side,C.dim,.45);}polygon(a.map(p=>[...p,6.02]),C.side);label('104',0,0,6.06,7);return;
    }
    if(def.package==='T-1-photo'){
      vertical(0,0,3,1.6,1.05,'#819da7',24);vertical(0,0,4.05,1.5,4.5,'#6d929e',24);for(let j=0;j<7;j++)for(let i=0;i<24;i++){const surface=(j,i)=>{const a=j*Math.PI/14,b=i*tau/24;return[1.45*Math.cos(a)*Math.cos(b),1.45*Math.cos(a)*Math.sin(b),8.55+1.45*Math.sin(a)];};polygon([surface(j,i),surface(j,i+1),surface(j+1,i+1),surface(j+1,i)],'#91b5ba',C.dim,.25);}path([[-1.2,0,3],[-.6,0,5.7],[.6,0,5.7],[1.2,0,3]],'#9c9d79',.6);return;
    }
    if(def.package==='axial-diode'){
      const length=def.body.w,r=def.body.d/2,z=def.body.z+r,point=(x,a)=>[x,r*Math.cos(a),z+r*Math.sin(a)];for(let i=0;i<24;i++){const a=i*tau/24,b=(i+1)*tau/24;polygon([point(-length/2,a),point(length/2,a),point(length/2,b),point(-length/2,b)],part.type==='zener'?'#8b6953':C.side,C.dim,.35);}for(const x of[-length/2,length/2])polygon(Array.from({length:24},(_,i)=>point(x,i*tau/24)),C.side,C.dim,.5);for(const x of[length/2-.75,length/2-.35])path(Array.from({length:25},(_,i)=>point(x,i*tau/24)),part.type==='zener'?'#383d42':'#bec8ca',1.3);label(part.type==='zener'?'5V1':'5819',-.4,0,z+r+.02,6);return;
    }
    if(part.type==='fsr'){
      polygon([[-3.81,-19.02,.45],[3.81,-19.02,.45],[3.81,28.17,.45],[-3.81,28.17,.45]],'#625c43',C.dim,.6);vertical(0,-19.02,.45,9.14,.46,'#243b40',40);polygon(Array.from({length:40},(_,i)=>[7.34*Math.cos(i*tau/40),-19.02+7.34*Math.sin(i*tau/40),.93]),'#152b34',stroke,.8);for(const x of[-1.27,1.27]){path([[x,-10,.95],[x,24,.95]],'#8b8a6a',.6);box(x,26.8,.76,1.3,2.7,.12,'#b6b9a2',C.dim);}label('FSR 402',0,-19.02,1,10);label('INTERLINK',0,-15.7,1,6);label('1   2',0,23.7,1,6);return;
    }
    if(part.type==='reed'){
      const closed=labResult?.readings[part.id]?.closed??false,cap=(x,a)=>[x,.9*Math.cos(a),3.9+.9*Math.sin(a)];
      path([[-5.08,0,3.9],[-1.3,0,3.9],[.35,0,closed?3.9:4.02]],closed?C.orange:'#a2afb2',1.4);path([[5.08,0,3.9],[1.1,0,3.9],[-.35,0,3.9]],closed?C.orange:'#a2afb2',1.4);
      for(let i=0;i<24;i++){const a=i*tau/24,b=(i+1)*tau/24;polygon([cap(-5.08,a),cap(-5.08,b),cap(5.08,b),cap(5.08,a)],'#2b6177',C.dim,.3);sceneCommands.at(-1).alpha=.22;}for(const x of[-4.7,4.7]){path(Array.from({length:25},(_,i)=>cap(x,i*tau/24)),'#758d99',.8);}return;
    }
    if(part.type==='inductor'){
      vertical(0,0,3,4.35,12,C.side,32);vertical(0,0,3,4.35,.8,'#243546');vertical(0,0,14.2,4.35,.8,'#243546');label('102K',0,0,15.1,10);label('BOURNS',0,2,15.1,6);
      if(layers.xray){const coil=[];for(let i=0;i<=400;i++){const t=i/400,a=t*tau*20;coil.push([3.7*Math.cos(a),3.7*Math.sin(a),4+t*10]);}path(coil,'#ad8f6a',.9);}return;
    }
    if(part.type==='rotarypot'){
      box(0,0,.6,10,9.2,6.8,'#183f46');box(0,0,.7,10.5,8.7,.35,'#6d8794',C.dim);box(0,0,6.9,9.8,8.5,.45,C.side,C.ink);
      for(const x of[-4.8,4.8]){box(x,-1.8,.8,.5,2.6,6.4,'#778e9d',C.dim);box(x,3.4,.7,.7,1.2,6.2,'#778e9d',C.dim);}
      vertical(0,0,7.3,3.2,1.2,C.side);vertical(0,0,8.5,2.95,1.5,'#8da4b1');
      const angle=(-140+280*part.position)*Math.PI/180,shaft=[],base=[];for(let i=0;i<28;i++){const a=i*tau/28,x=Math.min(2,3*Math.cos(a)),y=3*Math.sin(a),rx=x*Math.cos(angle)-y*Math.sin(angle),ry=x*Math.sin(angle)+y*Math.cos(angle);base.push([rx,ry,9.5]);shaft.push([rx,ry,25.5]);}for(let i=0;i<shaft.length;i++)polygon([base[i],base[(i+1)%base.length],shaft[(i+1)%shaft.length],shaft[i]],C.top,C.dim,.45);polygon(shaft,'#b0c0c3',stroke,.7);
      path([[0,0,25.65],[2.6*Math.cos(angle),2.6*Math.sin(angle),25.65]],C.orange,1.5);
      for(const [index,x]of[-5,0,5].entries()){box(x,5.2,1.1,.7,2.1,.4,'#adbac0',C.dim);label(String(index+1),x,4.5,7.45,6);}
      label('BOURNS',0,-2,7.5,7);label('B103',0,2.8,7.5,7);return;
    }
    if(part.type==='ldr'){
      ring(0,-.9,5.05,1.7,2.05,'#7b715d',C.dim);for(let i=0;i<32;i++){const a=i*tau/32,b=(i+1)*tau/32;polygon([[1.7*Math.cos(a),-.9,5.05+2.05*Math.sin(a)],[1.7*Math.cos(b),-.9,5.05+2.05*Math.sin(b)],[1.7*Math.cos(b),.9,5.05+2.05*Math.sin(b)],[1.7*Math.cos(a),.9,5.05+2.05*Math.sin(a)]],'#887d69',C.dim,.3);}ring(0,.9,5.05,1.7,2.05,'#b4a083',stroke);for(const x of[-1.15,1.15])path([[x,.93,3.7],[x,.93,6.4]],'#b1c0c5',.75);
      for(let i=0;i<7;i++){const z=3.9+i*.35,from=i%2?-1.1:1.1,to=i%2?.65:-.65;path([[from,.95,z],[to,.95,z],[to,.95,z+.17]],'#735956',.6);}path([[-1.25,0,3],[-1.25,0,3.5]],C.ink,.7);path([[1.25,0,3],[1.25,0,3.5]],C.ink,.7);return;
    }
    if(part.type==='ntc'){
      const surface=(a,b)=>[1.65*Math.cos(a)*Math.cos(b),1.5*Math.sin(a),4.65+1.65*Math.cos(a)*Math.sin(b)];for(let j=0;j<10;j++)for(let i=0;i<24;i++){const a=-Math.PI/2+j*Math.PI/10,b=i*tau/24;polygon([surface(a,b),surface(a,b+tau/24),surface(a+Math.PI/10,b+tau/24),surface(a+Math.PI/10,b)],'#879492',C.dim,.23);}const dot=[];for(let i=0;i<20;i++){const angle=i*tau/20,x=.2+.43*Math.cos(angle),z=5.15+.43*Math.sin(angle),y=1.5*Math.sqrt(Math.max(0,1-(x/1.65)**2-((z-4.65)/1.65)**2))+.015;dot.push([x,y,z]);}polygon(dot,'#6099bf',C.blue,.4);box(-1.27,0,2.7,.7,.7,1,C.top,C.dim);box(1.27,0,2.7,.7,.7,1,C.top,C.dim);return;
    }
    if(part.type==='tmp36'||def.package==='TO-92'){
      const outline=[],radius=def.body.w/2;for(let i=0;i<=24;i++){const a=-Math.PI*.24+i*Math.PI*1.48/24;outline.push([radius*Math.cos(a),radius*Math.sin(a)]);}const front=(def.body.offsetY||0)-def.body.d/2;for(const p of outline)p[1]=Math.max(front,p[1]);const low=outline.map(([x,y])=>[x,y,def.body.z]),high=outline.map(([x,y])=>[x,y,def.body.top]);for(let i=0;i<low.length;i++)polygon([low[i],low[(i+1)%low.length],high[(i+1)%low.length],high[i]],C.side,C.dim,.45);polygon(high,C.side,stroke,.7);label(def.marking||'TMP36',0,-.1,def.body.top+.05,7);label(def.frontPinText||(part.type==='pnp'?'C  B  E':part.type==='nmos'?'S  G  D':'+  O  −'),0,front+.05,def.body.top+.06,5.5);return;
    }
    throw Error('Missing drawing for '+part.type);
  }
  const expansionGeneric=genericPart;genericPart=part=>expansionDevices.get(part.type)?expansionDrawing(part):expansionGeneric(part);
  const expansionSizing=deviceSizing;deviceSizing=part=>{const info=expansionSizing(part),def=expansionDevices.get(part.type);if(def){info.leadDiameter=def.leadDiameter?def.leadDiameter.toFixed(2)+' mm':'Native terminal';info.housing=def.reference+'; manufacturer dimensions. '+(def.mount==='breadboard'?'Lead roots and formed hole tips are separately represented.':'Use jumper wires at its native terminals.');info.pitch=def.mount==='external'?'Native '+Math.min(...def.pins.flatMap((p,i)=>def.pins.slice(i+1).map(q=>Math.hypot(p.x-q.x,p.y-q.y)).filter(v=>v>.001))).toFixed(2)+' mm minimum contact spacing; use the pin table for each terminal':'2.54 mm breadboard hole grid; exact lead spacing is shown in the pin reference';}return info;};
  const expansionInspector=renderInspector;renderInspector=()=>{expansionInspector();const p=selectedPart(),def=p&&expansionDevices.get(p.type);if(!def||panel!=='properties')return;const container=$('#cw-inspector-content');container.insertAdjacentHTML('beforeend','<hr class="cw-inspector-rule"><span class="cw-mono">'+escapeHTML(def.reference)+'</span>'+def.controls.filter(field=>field.kind!=='action').map(field=>'<label class="cw-field">'+escapeHTML(field.label)+' <output data-device-output="'+field.key+'">'+expansionDevices.value(p,field.key,field.initial)+' '+field.unit+'</output><input data-device-control="'+field.key+'" type="'+(field.max-field.min<=2000?'range':'number')+'" min="'+field.min+'" max="'+field.max+'" step="'+field.step+'" value="'+expansionDevices.value(p,field.key,field.initial)+'"></label>').join('')+'<p class="cw-inspector-sub" id="cw-device-reading"></p><details class="cw-details"><summary>Electrical model and reference</summary><p class="cw-inspector-sub">'+escapeHTML(def.function)+'</p><p class="cw-inspector-sub">'+escapeHTML(def.limits)+'</p><a href="'+def.source+'" target="_blank" rel="noopener">Manufacturer reference ↗</a></details>');
    for(const field of def.controls.filter(f=>f.kind==='action')){container.insertAdjacentHTML('beforeend','<button type="button" class="outline" data-device-action="'+field.key+'">'+escapeHTML(field.label)+'</button>');container.querySelector('[data-device-action="'+field.key+'"]').addEventListener('click',()=>{checkpoint(field.label);p[field.key]=expansionDevices.value(p,field.key,0)+1;creatorInputChanged();});}
    if(def.keyLabels){container.insertAdjacentHTML('beforeend','<div class="cw-keypad-controls" role="group" aria-label="Hold matrix keys">'+def.keyLabels.map((label,i)=>'<button type="button" class="outline" data-matrix-key="'+i+'" aria-pressed="'+!!(p.keys&(1<<i))+'">'+label+'</button>').join('')+'</div><p class="cw-inspector-sub">Click keys to hold or release them. Multiple keys share the physical row/column matrix.</p>'); for(const key of container.querySelectorAll('[data-matrix-key]'))key.addEventListener('click',()=>{checkpoint('Toggle matrix key');p.keys^=1<<Number(key.dataset.matrixKey);key.setAttribute('aria-pressed',String(!!(p.keys&(1<<Number(key.dataset.matrixKey)))));creatorInputChanged();});}
    if(p.type==='ssd1306'){container.insertAdjacentHTML('beforeend','<button type="button" id="cw-oled-example" class="outline">Open wired Uno OLED example</button><p class="cw-inspector-sub"><a href="/labs/circuit/firmware/oled-uno.c" target="_blank">Example source ↗</a> · <a href="/labs/circuit/firmware/oled-uno.hex" download>Compiled Uno program</a></p>');$('#cw-oled-example').addEventListener('click',()=>creatorOLEDLesson());}
    if(['fourdigit','max7219','ws2812','ds3231'].includes(p.type)){container.insertAdjacentHTML('beforeend','<button type="button" id="cw-displays-example" class="outline">Open wired Uno displays and clock</button><p class="cw-inspector-sub"><a href="/labs/circuit/firmware/displays-clock-uno.c" target="_blank">Example source ↗</a> · <a href="/labs/circuit/firmware/displays-clock-uno.hex" download>Compiled Uno program</a></p>');$('#cw-displays-example').addEventListener('click',async e=>{e.currentTarget.disabled=true;try{await creatorDisplayClockLesson();}catch(error){e.target.disabled=false;$('#cw-device-reading').textContent=error.message;}});}
    if(['mcp23017','eeprom24'].includes(p.type)){container.insertAdjacentHTML('beforeend','<button type="button" id="cw-i2c-example" class="outline">Open wired Uno I²C example</button><p class="cw-inspector-sub"><a href="/labs/circuit/firmware/i2c-components-uno.c" target="_blank">Example source ↗</a> · <a href="/labs/circuit/firmware/i2c-components-uno.hex" download>Compiled Uno program</a></p>');$('#cw-i2c-example').addEventListener('click',async e=>{e.currentTarget.disabled=true;try{await creatorI2CExpansionLesson();}catch(error){e.target.disabled=false;$('#cw-device-reading').textContent=error.message;}});}
    for(const input of container.querySelectorAll('[data-device-control]')){const field=def.controls.find(f=>f.key===input.dataset.deviceControl);let recorded=false;const apply=()=>{if(!recorded){checkpoint('Adjust '+p.id+' '+field.label);recorded=true;}p[field.key]=clamp(Number(input.value),field.min,field.max);const out=container.querySelector('[data-device-output="'+field.key+'"]');if(out)out.textContent=p[field.key]+' '+field.unit;creatorInputChanged();};input.addEventListener(input.type==='range'?'input':'change',apply);input.addEventListener('change',()=>{recorded=false;});}
  };
  // Keep the active slider in place while the solver and canvas update.
  const expansionInputChanged=creatorInputChanged;creatorInputChanged=()=>{const p=selectedPart();if(!p||!expansionDevices.get(p.type))return expansionInputChanged();creatorRefresh(true);if(power)creatorAdvance(.00001);drawWorld();updateReadings();save();};
  const expansionReadings=updateReadings;updateReadings=()=>{expansionReadings();const p=selectedPart(),def=p&&expansionDevices.get(p.type),out=$('#cw-device-reading'),r=p&&labResult?.readings[p.id];if(!def||!out||!r)return;const values=[];if(r.calendar)values.push(r.calendar.replace('T',' ').replace('Z',' UTC')+' · '+(r.backup?'VBAT backup':'VCC primary'));if(r.direction)values.push(r.direction+' · '+r.state);if(r.rgb)values.push('RGB '+r.rgb.join(' / ')+' · '+r.frames+' latched frames');if(Number.isFinite(r.peakCurrent))values.push((r.peakCurrent*1000).toFixed(2)+' mA peak · '+r.scanDigits+' scanned digits');if(Number.isFinite(r.lowRail))values.push(r.lowRail.toFixed(2)+' V LV / '+r.highRail.toFixed(2)+' V HV');if(Number.isFinite(r.storedBytes))values.push(r.storedBytes+' stored bytes · '+r.writeCycles+' completed page writes');if(r.rom)values.push('ROM '+r.rom);if(Number.isFinite(r.resolution))values.push(r.resolution+' bit');if(Number.isFinite(r.frameCount))values.push('NEC frames sent: '+r.frameCount);if(Number.isFinite(r.warmup)&&r.warmup>0)values.push('Settling '+r.warmup.toFixed(1)+' s');if(Number.isFinite(r.pulseWidth))values.push((r.pulseWidth*1000000).toFixed(1)+' µs echo');if(Number.isFinite(r.pressure))values.push(r.pressure.toFixed(2)+' hPa');if(Number.isFinite(r.humidity))values.push(r.humidity.toFixed(1)+' %RH');if(Number.isFinite(r.code))values.push((p.type==='mcp3008'?'ADC CH'+r.channel+' '+r.code+' / 1023':'DAC '+r.code+' / 4095'));if(typeof r.busy==='boolean')values.push(r.busy?'Device busy':'Device ready');if(Number.isFinite(r.portA))values.push('Port A 0x'+r.portA.toString(16).padStart(2,'0')+' · Port B 0x'+r.portB.toString(16).padStart(2,'0'));if(Number.isFinite(r.charge))values.push(r.charge.toFixed(2)+'% battery charge');if(typeof r.blown==='boolean')values.push(r.blown?'Fuse open / replace cartridge':'Fuse intact');if(typeof r.tripped==='boolean')values.push(r.tripped?'PTC hot / limiting':'PTC cool');if(Number.isFinite(r.resistance))values.push(fmtR(r.resistance));if(Number.isFinite(r.temperature))values.push('Body '+r.temperature.toFixed(1)+' °C');if(r.outputV!==undefined)values.push(r.outputV===null?'Output unpowered':r.outputV.toFixed(3)+' V output');if(Number.isFinite(r.rpm))values.push(r.rpm.toFixed(0)+' rpm');if(Number.isFinite(r.position))values.push(r.position.toFixed(2)+(p.type==='stepper'?'°':' mm'));if(Number.isFinite(r.current))values.push((r.current*1000).toFixed(3)+' mA');if(Number.isFinite(r.energy))values.push((r.energy*1000000).toFixed(3)+' µJ stored');if(typeof r.closed==='boolean')values.push(r.closed?'Contacts closed':'Contacts open');if(Number.isFinite(r.power))values.push((r.power*1000).toFixed(2)+' mW');out.textContent=values.join(' · ');};
}

const supplyCapacityInspector=renderInspector;renderInspector=()=>{supplyCapacityInspector();const p=selectedPart();if(p?.type!=='supply'||panel!=='properties')return;$('#cw-inspector-content').insertAdjacentHTML('beforeend','<label class="cw-field">Supply current rating / A<input id="cw-supply-rating" type="number" min=".05" max="5" step=".05" value="'+(p.maxCurrent||.25)+'"></label><p class="cw-inspector-sub">The bench models a constant-voltage source with 0.1 Ω internal resistance. Verification flags loads above this rating; constant-current regulation is not simulated.</p>');$('#cw-supply-rating').addEventListener('change',e=>{const value=Number(e.target.value);if(!Number.isFinite(value))return;checkpoint('Change supply rating');p.maxCurrent=clamp(value,.05,5);creatorInputChanged();});};

const controllerFirmwareInfo={attiny85:{extension:'.hex',file:'attiny85-example',label:'ATtiny85 Intel HEX',example:'PB0 timer blink; PB1 EEPROM result; PB2 / ADC1 input; PB3 threshold output; PB4 Timer1 PWM.'},pico:{extension:'.uf2',file:'pico-example',label:'RP2040 UF2',example:'GP25 on-board blink; GP0 button input; GP1 inverted button; GP26 / ADC0 input; GP22 ADC threshold output.'},esp32:{extension:'.bin',file:'esp32-gpio',source:'esp32-example',label:'Classic ESP32 merged flash BIN',example:'GPIO4 input is copied to GPIO2. Connect an external LED through a resistor; the DevKitC has no GPIO2 user LED.'}};
async function creatorControllerLesson(type){checkpoint('Open wired '+type+' example');setPower(false);parts=[];wires=[];notes=[];boards=[{type:'full',x:0,y:0,railMode:'continuous'}];project='custom';labTitle=type+' / firmware and real pins';creatorPlace({...defaultPart('supply',-570,145),id:'PS1',value:5,maxCurrent:1});creatorPlace({...defaultPart(type,type==='attiny85'?-140:-320,type==='attiny85'?0:-330),id:'MCU1'});creatorPlace({...defaultPart('rotarypot',150,-240),id:'INPUT1',position:type==='esp32'?.9:.75});creatorPlace({...defaultPart('resistor',80,56),id:'R1',value:680});creatorPlace({...defaultPart('led',180,0),id:'LED1',lightColor:'#62ffa0'});const rail=(id,pin,r)=>creatorAutoJoin(id,pin,r),join=(a,b,c,d)=>creatorAutoJoin(a,b,c,d);rail('PS1','+','UP+');rail('PS1','-','UP-');const vcc=type==='attiny85'?'8':type==='pico'?'VBUS':'5V',gnd=type==='attiny85'?'4':'GND',logic=type==='attiny85'?'8':'3V3',output=type==='attiny85'?'5':type==='pico'?'GP22':'GPIO2',input=type==='attiny85'?'7':type==='pico'?'GP26':'GPIO4';rail('MCU1',vcc,'UP+');rail('MCU1',gnd,'UP-');join('MCU1',logic,'INPUT1','3');rail('INPUT1','1','UP-');join('INPUT1','2','MCU1',input);join('MCU1',output,'R1','1');join('R1','2','LED1','A');rail('LED1','K','UP-');selected='MCU1';panel='properties';labScope={part:'MCU1',pin:output};camera={yaw:-.2,elevation:1.1,zoom:1,panX:0,panY:0,cx:0,cy:0};creatorReset();closeOverlay();renderAll();creatorFitCamera();setPower(true);save();}
function openControllerProgram(p){const info=controllerFirmwareInfo[p.type],def=expansionDevices.get(p.type);if(!info)return;const base='/labs/circuit/firmware/';openUtility(def.name.toUpperCase()+' / PROGRAM','Compiled firmware, connected to real pins.','Power comes from the circuit. Loading a program resets this controller.',`<div class="cw-help-layout"><section><h4>Built-in program</h4><p>${escapeHTML(info.example)}</p><button id="cw-controller-example" class="outline" type="button">Open wired ${escapeHTML(p.type)} example</button><button id="cw-controller-default" class="outline" type="button">Restore built-in program</button><p><a href="${base+(info.source||info.file)}.c" target="_blank">Example source ↗</a> · <a href="${base+info.file+info.extension}" download>Compiled ${info.extension.slice(1).toUpperCase()}</a></p><p class="cw-inspector-sub">${escapeHTML(def.function)}</p></section><section><h4>Upload ${escapeHTML(info.label)}</h4><label class="cw-field">Compiled program<input id="cw-controller-file" type="file" accept="${info.extension}"></label><p id="cw-controller-file-status" class="cw-inspector-sub">${escapeHTML(p.firmwareRef?.name||(p.firmwareHex?'Custom HEX firmware':'Built-in example'))}</p><button id="cw-controller-upload" class="primary" type="button">Load firmware</button><p class="cw-inspector-sub">Binary firmware is saved separately on this device. Circuit JSON stores its name and fingerprint. When sharing a circuit on another device, upload the same firmware file there.</p>${p.type==='esp32'?'<details class="cw-details"><summary>Serial bus wiring</summary><p class="cw-inspector-sub">Set these to the GPIO pads used by your firmware and actual jumpers. The firmware still configures the hardware bus.</p>'+[['i2cSDA','I²C SDA',21],['i2cSCL','I²C SCL',22],['spiCS','SPI CS',5],['spiCLK','SPI SCK',18],['spiMOSI','SPI MOSI',23],['spiMISO','SPI MISO',19],['spiMode','SPI mode',0]].map(([key,label,value])=>'<label class="cw-field">'+label+'<input type="number" data-controller-bus="'+key+'" min="0" max="'+(key==='spiMode'?3:39)+'" value="'+(p[key]??value)+'"></label>').join('')+'<button id="cw-controller-buses" type="button" class="outline">Apply bus wiring</button></details>':''}<details class="cw-details"><summary>Supported behavior and limits</summary><p class="cw-inspector-sub">${escapeHTML(def.limits)}</p></details></section></div>`);
 const reset=()=>{setPower(false);forgetControllerRuntime(p.id);creatorReset();closeOverlay();renderAll();save();};$('#cw-controller-example').onclick=()=>creatorControllerLesson(p.type);$('#cw-controller-default').onclick=()=>{checkpoint('Restore controller example');delete p.firmwareHex;delete p.firmwareRef;reset();};
 $('#cw-controller-upload').onclick=async e=>{const button=e.currentTarget,status=$('#cw-controller-file-status'),file=$('#cw-controller-file').files[0];if(!file){status.textContent='Choose a '+info.extension+' file first.';return;}button.disabled=true;try{if(file.size>(p.type==='attiny85'?100000:4*1024*1024))throw Error('Firmware file is too large.');if(!file.name.toLowerCase().endsWith(info.extension))throw Error('Choose a '+info.extension+' file for this controller.');status.textContent='Checking firmware…';await CircuitProcessors.ensure(p.type);const bytes=new Uint8Array(await file.arrayBuffer());if(p.type==='attiny85'){const hex=new TextDecoder().decode(bytes);new CircuitTiny.TinyRuntime(hex,p);checkpoint('Load ATtiny85 firmware');delete p.firmwareRef;p.firmwareHex=hex;}else{if(p.type==='pico')new CircuitPico.PicoRuntime(bytes,p);else CircuitESP.validateBIN(bytes);const ref=await CircuitProcessors.storeImage(bytes,file.name,p.type);checkpoint('Load '+p.type+' firmware');delete p.firmwareHex;p.firmwareRef=ref;}reset();toast('Firmware loaded. Power on to run it.');}catch(error){status.textContent=error.message;button.disabled=false;}};
 $('#cw-controller-buses')?.addEventListener('click',()=>{const entries=Array.from(document.querySelectorAll('[data-controller-bus]'),input=>[input.dataset.controllerBus,Number(input.value)]);if(entries.some(([key,v])=>!Number.isInteger(v)||v<0||v>(key==='spiMode'?3:39))){toast('Use valid GPIO numbers and SPI mode 0–3.');return;}checkpoint('Set ESP32 bus wiring');Object.assign(p,Object.fromEntries(entries));reset();});
}
const controllerProgramInspector=renderInspector;renderInspector=()=>{controllerProgramInspector();const p=selectedPart();if(!p||panel!=='properties'||!controllerFirmwareInfo[p.type])return;$('#cw-inspector-content').insertAdjacentHTML('beforeend','<button id="cw-controller-program" type="button" class="outline">Program / firmware</button><button id="cw-controller-wired" type="button" class="outline">Open wired '+escapeHTML(p.type)+' example</button>');$('#cw-controller-program').onclick=()=>openControllerProgram(p);$('#cw-controller-wired').onclick=()=>creatorControllerLesson(p.type);};

// Camera calculations use one clipped view volume for drawing and picking.
const CIRCUIT_ZOOM_MIN=.02,CIRCUIT_ZOOM_MAX=4;
let circuitBoundsMemo=null;
function circuitBounds(){
  const key=preparedCircuit?.signature||labSignature;
  if(circuitBoundsMemo?.key===key)return circuitBoundsMemo;
  const points=[];
  for(const board of boards){const b=circuitBoardBody(board);points.push([b.x-b.w/2,b.y-b.d/2,b.z],[b.x+b.w/2,b.y+b.d/2,b.top]);}
  for(const part of parts){const b=physicalBody(part);if(!b)continue;const x=b.radius||b.w/2,y=b.radius||b.d/2;points.push([b.x-x,b.y-y,b.z],[b.x+x,b.y+y,b.top]);}
  for(const wire of wires)for(const p of solidWirePath(wire))points.push(p);
  if(!points.length)points.push([-100,-100,0],[100,100,50]);
  return circuitBoundsMemo={key,minX:Math.min(...points.map(p=>p[0])),maxX:Math.max(...points.map(p=>p[0])),minY:Math.min(...points.map(p=>p[1])),maxY:Math.max(...points.map(p=>p[1])),minZ:Math.min(...points.map(p=>p[2]))-20,maxZ:Math.max(...points.map(p=>p[2]))+40};
}
function circuitTopView(){return Math.abs(camera.elevation-Math.PI/2)<.0001;}
let circuitCameraMemo=null;
function circuitCamera(){const b=circuitBounds(),cached=circuitCameraMemo;if(cached&&cached.bounds===b&&cached.yaw===camera.yaw&&cached.elevation===camera.elevation&&cached.zoom===camera.zoom&&cached.cx===camera.cx&&cached.cy===camera.cy&&cached.panX===camera.panX&&cached.panY===camera.panY&&cached.width===W&&cached.height===H)return cached;const radius=Math.hypot(Math.max(Math.abs(b.minX-camera.cx),Math.abs(b.maxX-camera.cx)),Math.max(Math.abs(b.minY-camera.cy),Math.abs(b.maxY-camera.cy)),Math.max(Math.abs(b.minZ),Math.abs(b.maxZ))),distance=Math.max(900,radius*2+100);return circuitCameraMemo={bounds:b,yaw:camera.yaw,elevation:camera.elevation,zoom:camera.zoom,cx:camera.cx,cy:camera.cy,c:Math.cos(camera.yaw),s:Math.sin(camera.yaw),se:Math.sin(camera.elevation),ce:Math.cos(camera.elevation),base:Math.min(W/600,H/430)*camera.zoom,distance,near:Math.max(1,distance-radius*1.25-50),far:distance+radius*1.25+50,top:circuitTopView(),panX:camera.panX,panY:camera.panY,width:W,height:H};}
projection=point=>{const m=circuitCamera(),x=point[0]-m.cx,y=point[1]-m.cy,z=point[2]||0,u=m.c*x-m.s*y,v=m.s*x+m.c*y,depth=m.ce*v+m.se*z,distance=m.distance-depth,k=m.base*(m.top?1:m.distance/Math.max(m.near,distance));return{x:W/2+m.panX+u*k,y:H/2+m.panY+(m.se*v-m.ce*z)*k,depth,k,visible:distance>=m.near&&distance<=m.far};};
screenWorld=(x,y)=>{const m=circuitCamera(),sx=x-W/2-m.panX,sy=y-H/2-m.panY;let u,v;if(m.top){u=sx/m.base;v=sy/m.base;}else{const denominator=m.se*m.base*m.distance+sy*m.ce;if(Math.abs(denominator)<Math.abs(m.base*m.distance)*.015)return{x:NaN,y:NaN,valid:false};v=sy*m.distance/denominator;u=sx*(m.distance-m.ce*v)/(m.base*m.distance);}const result={x:m.cx+m.c*u+m.s*v,y:m.cy-m.s*u+m.c*v};return{...result,valid:Number.isFinite(result.x)&&Number.isFinite(result.y)&&Math.abs(result.x)<=20000&&Math.abs(result.y)<=20000};};
const finitePlacement=findPlacement;findPlacement=(part,x=part.x,y=part.y,options={})=>Number.isFinite(x)&&Number.isFinite(y)?finitePlacement(part,x,y,options):null;
creatorFitCamera=()=>{creatorRefresh();const b=circuitBounds();Object.assign(camera,{cx:(b.minX+b.maxX)/2,cy:(b.minY+b.maxY)/2,zoom:1,panX:0,panY:0});const corners=[];for(const x of[b.minX,b.maxX])for(const y of[b.minY,b.maxY])for(const z of[b.minZ,b.maxZ])corners.push([x,y,z]);const p=corners.map(projection),minX=Math.min(...p.map(p=>p.x)),maxX=Math.max(...p.map(p=>p.x)),minY=Math.min(...p.map(p=>p.y)),maxY=Math.max(...p.map(p=>p.y));camera.zoom=clamp(Math.min((W-110)/Math.max(1,maxX-minX),(H-100)/Math.max(1,maxY-minY),1.5),CIRCUIT_ZOOM_MIN,CIRCUIT_ZOOM_MAX);const q=corners.map(projection);camera.panX=(W+45)/2-(Math.min(...q.map(p=>p.x))+Math.max(...q.map(p=>p.x)))/2;camera.panY=(H-15)/2-(Math.min(...q.map(p=>p.y))+Math.max(...q.map(p=>p.y)))/2;drawWorld();updateReadings();};
function circuitBoardBody(board){
  const profile=boardProfile(board);
  return profile.external
    ? {x:board.x,y:board.y,w:board.type==='mega'?175:130,d:86,z:7,top:23}
    : {x:board.x,y:board.y,w:profile.halfX*2,d:profile.halfY*2,z:-8.5*BB.unitsPerMM,top:BB.surface};
}
function circuitPickRay(x,y){
  const m=circuitCamera(),floor=screenWorld(x,y);
  if(!floor.valid)return null;
  const origin=m.top?[floor.x,floor.y,m.distance]:[m.cx+m.s*m.ce*m.distance,m.cy+m.c*m.ce*m.distance,m.se*m.distance];
  const direction=m.top?[0,0,-1]:[floor.x-origin[0],floor.y-origin[1],-origin[2]];
  return{origin,direction};
}
function intersectCircuitBox(ray,body){
  if(!ray||!body)return null;
  const {origin,direction}=ray,w=body.radius||body.w/2,d=body.radius||body.d/2;
  const low=[body.x-w,body.y-d,body.z],high=[body.x+w,body.y+d,body.top];
  let near=0,far=Infinity;
  for(let i=0;i<3;i++){
    if(Math.abs(direction[i])<1e-9){
      if(origin[i]<low[i]||origin[i]>high[i])return null;
    }else{
      const a=(low[i]-origin[i])/direction[i],b=(high[i]-origin[i])/direction[i];
      near=Math.max(near,Math.min(a,b));
      far=Math.min(far,Math.max(a,b));
      if(far<near)return null;
    }
  }
  const hit=projection(origin.map((value,i)=>value+direction[i]*near));
  return hit.visible?{rayDistance:near,depth:hit.depth}:null;
}
function pickCircuitPart(x,y,ray=circuitPickRay(x,y)){
  let best=null;
  for(const part of parts){
    const hit=intersectCircuitBox(ray,physicalBody(part));
    if(hit&&(!best||hit.rayDistance<best.rayDistance))best={id:part.id,part,...hit};
  }
  return best;
}
const cameraReadings=updateReadings;updateReadings=()=>{cameraReadings();$('#cw-top').setAttribute('aria-pressed',view==='build'&&circuitTopView());$('#cw-iso').setAttribute('aria-pressed',view==='build'&&!circuitTopView());};

// Routes change their centerlines, never their electrical endpoint identities.
const wireRoutingSource=solidWirePath;
let wireRoutePlan=null,wireRouteEdit=null,wireRouteGesture=null;
function wireRoutingKey(){return JSON.stringify([boards,parts.map(p=>[p.id,p.type,p.x,p.y,p.r,p.pins,p.pitch,p.leadSpanPitches]),wires.map(w=>[w.a,w.b,w.aPort,w.bPort,w.bend,w.waypoint,w.slack])]);}
function routeHeapPush(heap,item){let i=heap.length;heap.push(item);while(i){const p=(i-1)>>1;if(heap[p][0]<=item[0])break;heap[i]=heap[p];i=p;}heap[i]=item;}
function routeHeapPop(heap){const first=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let child=i*2+1;if(child+1<heap.length&&heap[child+1][0]<heap[child][0])child++;if(heap[child][0]>=last[0])break;heap[i]=heap[child];i=child;}heap[i]=last;}return first;}
function jumperEscape(wire,side,end,bodyById){
  const body=bodyById.get(wire[side+'Port']?.part);
  if(!body)return null;
  const halfX=body.radius||body.w/2,halfY=body.radius||body.d/2,step=BB.pitch/2;
  const edges=[[0,-1,body.x-halfX],[0,1,body.x+halfX],[1,-1,body.y-halfY],[1,1,body.y+halfY]];
  edges.sort(([axisA,,edgeA],[axisB,,edgeB])=>Math.abs(end[axisA]-edgeA)-Math.abs(end[axisB]-edgeB));
  const [axis,direction,edge]=edges[0],point=[...end];
  // Only snap along the direction away from the connector, preserving its exact pin lane.
  point[axis]=direction*Math.ceil((Math.max(edge*direction,end[axis]*direction)+BB.pitch*.9)/step)*step;
  point[2]=Math.max(end[2]+BB.pitch*.25,body.top+BB.leadDiameter/2);
  return{point,axis,direction};
}
function alignJumperLanes(grid,start,end){
  const align=(exit,first,delta)=>{
    if(!exit)return;
    const tangent=1-exit.axis,lane=grid[first][tangent];
    let last=first;
    while(grid[last+delta]?.[tangent]===lane)last+=delta;
    // If both terminals share a straight run, align the two ends independently.
    if(last===first+(grid.length-1)*delta)last=first;
    for(let i=first;;i+=delta){
      grid[i][tangent]=exit.point[tangent];
      if(i===last)break;
    }
  };
  align(start,0,1);
  align(end,grid.length-1,-1);
}
function roundedJumperRoute(points,startZ,endZ,height){
  const compact=[];
  for(const p of points){
    const prev=compact.at(-1),before=compact.at(-2);
    if(prev&&Math.hypot(prev[0]-p[0],prev[1]-p[1])<1e-6)continue;
    if(before){
      const dx=prev[0]-before[0],dy=prev[1]-before[1],nx=p[0]-prev[0],ny=p[1]-prev[1];
      if(Math.abs(dx*ny-dy*nx)<1e-6&&dx*nx+dy*ny>0)compact.pop();
    }
    compact.push(p);
  }
  if(compact.length<2)return compact.map(p=>[p[0],p[1],startZ]);
  const smooth=[compact[0]];
  for(let i=1;i<compact.length-1;i++){
    const a=compact[i-1],b=compact[i],c=compact[i+1],la=Math.hypot(b[0]-a[0],b[1]-a[1]),lb=Math.hypot(c[0]-b[0],c[1]-b[1]);
    const r=Math.min(BB.pitch*.65,la*.25,lb*.25),entry=b.map((v,k)=>v-(v-a[k])*r/la),exit=b.map((v,k)=>v+(c[k]-v)*r/lb);
    smooth.push(entry);
    for(let j=1;j<=6;j++){const t=j/6,s=1-t;smooth.push(entry.map((v,k)=>s*s*v+2*s*t*b[k]+t*t*exit[k]));}
  }
  smooth.push(compact.at(-1));
  const distance=[0];
  for(let i=1;i<smooth.length;i++)distance[i]=distance[i-1]+Math.hypot(smooth[i][0]-smooth[i-1][0],smooth[i][1]-smooth[i-1][1]);
  return smooth.map((p,i)=>{
    const t=distance[i]/Math.max(.001,distance.at(-1)),base=startZ+(endZ-startZ)*t;
    return[p[0],p[1],base+Math.sin(Math.PI*t)*(height-Math.max(startZ,endZ))];
  });
}
function routeGrid(a,b,obstacles,occupied,bend,startExit=null,endExit=null,reserved=null){
  const step=BB.pitch/2,sx=Math.round(a[0]/step),sy=Math.round(a[1]/step),ex=Math.round(b[0]/step),ey=Math.round(b[1]/step),margin=18,minX=Math.min(sx,ex)-margin,maxX=Math.max(sx,ex)+margin,minY=Math.min(sy,ey)-margin,maxY=Math.max(sy,ey)+margin,width=maxX-minX+1,height=maxY-minY+1;
  if(width*height>180000)return null;
  const id=(x,y)=>(y-minY)*width+x-minX,start=id(sx,sy),end=id(ex,ey),scores=new Map([[start,0]]),parents=new Map(),heap=[];routeHeapPush(heap,[0,start,sx,sy,0]);let visits=0;
  while(heap.length&&visits++<30000){const[,node,x,y,axis]=routeHeapPop(heap);if(node===end){const path=[];let n=end;while(n!==undefined){path.push([(n%width+minX)*step,(Math.floor(n/width)+minY)*step]);n=parents.get(n);}return path.reverse();}const score=scores.get(node);
    for(const[dx,dy,nextAxis]of[[1,0,1],[-1,0,1],[0,1,2],[0,-1,2]]){
      const nx=x+dx,ny=y+dy;
      if(nx<minX||nx>maxX||ny<minY||ny>maxY)continue;
      const next=id(nx,ny),cell=nx+','+ny,sign=dx+dy;
      if(node===start&&startExit&&nextAxis===startExit.axis+1&&sign===-startExit.direction)continue;
      if(next===end&&endExit&&nextAxis===endExit.axis+1&&sign===endExit.direction)continue;
      const px=nx*step,py=ny*step;
      if(next!==end&&reserved?.has(cell)||obstacles.some(o=>px>o.minX&&px<o.maxX&&py>o.minY&&py<o.maxY))continue;
      const cost=score+1+(axis&&axis!==nextAxis?.8:0)+(occupied.has(cell)?14:0)+(node===start&&bend==='yx'&&nextAxis===1?.5:node===start&&bend!=='yx'&&nextAxis===2?.5:0);
      if(cost>=(scores.get(next)??Infinity))continue;
      scores.set(next,cost);parents.set(next,node);
      routeHeapPush(heap,[cost+Math.abs(ex-nx)+Math.abs(ey-ny),next,nx,ny,nextAxis]);
    }
  }return null;
}
function buildWireRoutes(){
  const key=wireRoutingKey();if(wireRoutePlan?.key===key&&wires.every((wire,i)=>wire===wireRoutePlan.wires[i]))return wireRoutePlan;
  if((boardMoveGesture||wireRouteGesture)&&wireRoutePlan)return wireRoutePlan;
  const plane=BB.surface+BB.leadDiameter*.55,paths=new Map(),occupied=new Set(),pads=new Map(allBoardHoles().map(h=>[holeKey(h.x,h.y),h])),owners=new Map();
  for(const part of parts)for(const pin of worldContacts(part)){const group=pads.get(holeKey(pin.point[0],pin.point[1]))?.group;if(group){if(!owners.has(group))owners.set(group,new Set());owners.get(group).add(part.id);}}
  const bodies=parts.map(part=>({part,b:physicalBody(part)})).filter(o=>o.b);
  const bodyById=new Map(bodies.map(({part,b})=>[part.id,b])),step=BB.pitch/2;
  const cellOf=p=>Math.round(p[0]/step)+','+Math.round(p[1]/step);
  const exits=new Map(),reserved=new Set();
  for(const wire of wires){
    const pair=['a','b'].map(side=>jumperEscape(wire,side,wireEndpoint(wire,side),bodyById));
    exits.set(wire,pair);
    for(const exit of pair)if(exit)reserved.add(cellOf(exit.point));
  }
  for(let index=0;index<wires.length;index++){
    const wire=wires[index],a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b');if(!a||!b)continue;
    const own=new Set([wire.aPort?.part,wire.bPort?.part]);for(const end of[a,b])for(const id of owners.get(pads.get(holeKey(end[0],end[1]))?.group)||[])own.add(id);
    if(wireKind(wire)==='jumper'){
      const [exitA,exitB]=exits.get(wire),escapeA=exitA?.point||[a[0],a[1],Math.max(a[2],plane)],escapeB=exitB?.point||[b[0],b[1],Math.max(b[2],plane)];
      const ports=new Set([wire.aPort?.part,wire.bPort?.part]);
      const obstacles=bodies.filter(o=>!own.has(o.part.id)||ports.has(o.part.id)).map(({b})=>{const x=b.radius||b.w/2,y=b.radius||b.d/2,clear=BB.leadDiameter/2+3;return{minX:b.x-x-clear,maxX:b.x+x+clear,minY:b.y-y-clear,maxY:b.y+y+clear};});
      const anchors=[escapeA,...(wire.waypoint?[wire.waypoint]:[]),escapeB],grid=[];
      for(let i=1;i<anchors.length;i++){
        const section=routeGrid(anchors[i-1],anchors[i],obstacles,occupied,wire.bend,i===1?exitA:null,i===anchors.length-1?exitB:null,reserved);
        if(!section){grid.length=0;break;}
        grid.push(...section.slice(i>1?1:0));
      }
      if(grid.length){
        for(const p of grid)occupied.add(cellOf(p));
        if(grid.length>1)alignJumperLanes(grid,exitA,exitB);
        const distance=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const height=Math.max(escapeA[2],escapeB[2])+Math.max(20,Math.min(65,distance*.12))+(index%5)*3+(wire.slack||0);
        const middle=roundedJumperRoute([a.slice(0,2),escapeA.slice(0,2),...(grid.length>1?grid:[]),escapeB.slice(0,2),b.slice(0,2)],escapeA[2],escapeB[2],height);
        const path=[[...a],...middle,[...b]];
        paths.set(wire,{path,a:[...a],b:[...b],avoidsBodies:true});
        continue;
      }
      const distance=Math.hypot(b[0]-a[0],b[1]-a[1]),height=Math.max(a[2],b[2],...bodies.filter(o=>!own.has(o.part.id)).filter(o=>o.b.x>=Math.min(a[0],b[0])-100&&o.b.x<=Math.max(a[0],b[0])+100&&o.b.y>=Math.min(a[1],b[1])-100&&o.b.y<=Math.max(a[1],b[1])+100).map(o=>o.b.top))+Math.max(30,Math.min(90,distance*.14))+(index%7)*5+(wire.slack||0),side=(index%5-2)*BB.pitch*.65,control=wire.waypoint||[(a[0]+b[0])/2+side,(a[1]+b[1])/2+side],c1=[a[0]+(control[0]-a[0])*.7,a[1]+(control[1]-a[1])*.7,height],c2=[b[0]+(control[0]-b[0])*.7,b[1]+(control[1]-b[1])*.7,height],path=[];
      for(let i=0;i<=32;i++){const t=i/32,s=1-t;path.push(a.map((v,k)=>s*s*s*v+3*s*s*t*c1[k]+3*s*t*t*c2[k]+t*t*t*b[k]));}paths.set(wire,{path,a:[...a],b:[...b]});continue;
    }
    const obstacles=bodies.filter(o=>!own.has(o.part.id)).map(({b})=>{const x=b.radius||b.w/2,y=b.radius||b.d/2,clear=BB.leadDiameter/2+2;return{minX:b.x-x-clear,maxX:b.x+x+clear,minY:b.y-y-clear,maxY:b.y+y+clear};});
    const anchors=[a,...(wire.waypoint?[[wire.waypoint[0],wire.waypoint[1],plane]]:[]),b],grid=[];
    for(let i=1;i<anchors.length;i++){const section=routeGrid(anchors[i-1],anchors[i],obstacles,occupied,wire.bend);if(!section){grid.length=0;break;}grid.push(...section.slice(i>1?1:0));}
    if(!grid.length){paths.set(wire,{path:wireRoutingSource(wire,true),a:[...a],b:[...b],fallback:true});continue;}
    const path=[[...a],[a[0],a[1],plane]],step=BB.pitch/2;
    for(let i=0;i<grid.length;i++){const[x,y]=grid[i],cross=occupied.has(Math.round(x/step)+','+Math.round(y/step))&&i>2&&i<grid.length-3;path.push([x,y,cross?plane+BB.leadDiameter*2.5:plane]);occupied.add(Math.round(x/step)+','+Math.round(y/step));}
    path.push([b[0],b[1],plane],[...b]);const compact=[];for(const p of path){const prev=compact.at(-1),before=compact.at(-2);if(prev&&p.every((v,k)=>Math.abs(v-prev[k])<1e-6))continue;if(before&&prev[2]===p[2]&&before[2]===p[2]&&(before[0]===prev[0]&&prev[0]===p[0]||before[1]===prev[1]&&prev[1]===p[1]))compact.pop();compact.push(p);}paths.set(wire,{path:compact,a:[...a],b:[...b]});
  }
  return wireRoutePlan={key,paths,wires:[...wires]};
}
solidWirePath=(wire,xray=layers.xray)=>{const route=buildWireRoutes().paths.get(wire);if(!route)return wireRoutingSource(wire,xray);const a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b'),last=route.path.length-1,drag=wireRouteGesture?.wire===wire?wireRouteGesture:null;return route.path.map((point,i)=>{const t=i/Math.max(1,last),p=point.map((v,k)=>v+(1-t)*(a[k]-route.a[k])+t*(b[k]-route.b[k]));if(drag){const weight=4*t*(1-t);p[0]+=(wire.waypoint[0]-drag.original[0])*weight;p[1]+=(wire.waypoint[1]-drag.original[1])*weight;}if(!xray)p[2]=Math.max(p[2],BB.surface+.05);return p;});};
function beginWireRouteEdit(index){const wire=wires[index];if(!wire)return;const a=wireEndpoint(wire,'a'),b=wireEndpoint(wire,'b');if(!wire.waypoint){checkpoint('Add wire route handle');wire.waypoint=[(a[0]+b[0])/2,(a[1]+b[1])/2];}wireRouteEdit=wire;setTool('select');closeOverlay();drawWorld();setText('#cw-camera-help','Drag the orange wire handle · exact end holes stay fixed · Esc finishes');save();}
const routeColors=openWireColors;openWireColors=()=>{routeColors();$('#cw-utility-body').insertAdjacentHTML('beforeend','<button type="button" id="cw-edit-wire-route" class="outline">Edit bend on canvas</button><p class="cw-inspector-sub">Select an existing wire above, then adjust its route without moving either terminal.</p>');$('#cw-edit-wire-route').addEventListener('click',()=>{const target=$('#cw-wire-target').value;if(target==='new'){toast('Select an existing wire to edit its bend.');return;}beginWireRouteEdit(Number(target));});};
canvas.addEventListener('pointerdown',event=>{if(event.button!==0||!wireRouteEdit||!wires.includes(wireRouteEdit))return;const w=wireRouteEdit.waypoint;if(!w)return;const a=wireEndpoint(wireRouteEdit,'a'),b=wireEndpoint(wireRouteEdit,'b'),q=projection([w[0],w[1],wireKind(wireRouteEdit)==='jumper'?Math.max(a[2],b[2])+45:BB.surface+4]);if(Math.hypot(event.offsetX-q.x,event.offsetY-q.y)>14)return;const start=screenWorld(event.offsetX,event.offsetY);if(!start.valid)return;event.preventDefault();event.stopImmediatePropagation();wireRouteGesture={wire:wireRouteEdit,start,original:[...w],recorded:false};canvas.setPointerCapture(event.pointerId);},{capture:true});
canvas.addEventListener('pointermove',event=>{if(!wireRouteGesture)return;event.preventDefault();event.stopImmediatePropagation();const p=screenWorld(event.offsetX,event.offsetY),g=wireRouteGesture;if(!p.valid)return;if(!g.recorded){checkpoint('Move wire bend');g.recorded=true;}g.wire.waypoint=[Math.round((g.original[0]+p.x-g.start.x)/6)*6,Math.round((g.original[1]+p.y-g.start.y)/6)*6];drawWorld();},{capture:true});
for(const type of['pointerup','pointercancel'])canvas.addEventListener(type,event=>{if(!wireRouteGesture)return;event.preventDefault();event.stopImmediatePropagation();if(type==='pointercancel')wireRouteGesture.wire.waypoint=wireRouteGesture.original;wireRouteGesture=null;wireRoutePlan=null;drawWorld();save();},{capture:true});
root.addEventListener('keydown',event=>{if(event.key==='Escape'){wireRouteEdit=null;wireRouteGesture=null;drawWorld();}});

wireColorButton.removeEventListener?.('click',routeColors);wireColorButton.addEventListener('click',()=>openWireColors());

// Selection uses the same projected wire paths and body bounds as the scene.
let sceneSelection=null,contextTarget=null;
const sceneItems={part:()=>parts,wire:()=>wires,board:()=>boards,note:()=>notes};
function sceneItemIndex(target){return target?sceneItems[target.kind]().indexOf(target.item):-1;}
function selectedSceneItem(){
  const part=selectedPart();
  if(part)return{kind:'part',item:part};
  return sceneItemIndex(sceneSelection)>=0?sceneSelection:null;
}
function sceneItemName(target){
  const {kind,item}=target;
  if(kind==='part')return item.id+' / '+(item.code||PARTS.find(p=>p.type===item.type)?.name||item.type);
  if(kind==='wire')return 'Wire '+(sceneItemIndex(target)+1);
  if(kind==='board')return 'BB—'+String(sceneItemIndex(target)+1).padStart(2,'0')+' / '+(BOARDS.find(b=>b.type===item.type)?.name||'Board');
  return 'Annotation';
}
function pickSceneWire(x,y,bodyHit){
  if(!layers.jumpers)return null;
  let best=null;
  for(const wire of wires){
    const points=solidWirePath(wire).map(projection);
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy;
      if(!a.visible||!b.visible||length<1e-6)continue;
      const t=clamp(((x-a.x)*dx+(y-a.y)*dy)/length,0,1);
      const distance=Math.hypot(x-a.x-t*dx,y-a.y-t*dy),depth=a.depth+t*(b.depth-a.depth);
      const radius=BB.leadDiameter/2*(a.k+t*(b.k-a.k));
      if(distance>Math.max(5,radius+2))continue;
      if(bodyHit&&!layers.xray&&(depth<bodyHit.depth-.2||distance>radius+1))continue;
      if(!best||distance<best.distance-.6||Math.abs(distance-best.distance)<=.6&&depth>=best.depth){
        best={kind:'wire',item:wire,distance,depth};
      }
    }
  }
  return best;
}
function pickSceneItem(x,y){
  if(view!=='build')return null;
  if(layers.notes)for(const note of [...notes].reverse()){
    const p=projection([note.x,note.y,5]);
    if(p.visible&&x>=p.x&&x<=p.x+113&&y>=p.y-25&&y<=p.y)return{kind:'note',item:note};
  }
  const ray=circuitPickRay(x,y),part=pickCircuitPart(x,y,ray);
  let board=null;
  for(const item of boards){
    const hit=intersectCircuitBox(ray,circuitBoardBody(item));
    if(hit&&(!board||hit.rayDistance<board.rayDistance))board={kind:'board',item,...hit};
  }
  const solid=part&&(!board||part.rayDistance<=board.rayDistance)?{kind:'part',item:part.part,...part}:board;
  return pickSceneWire(x,y,solid?.kind==='part'?solid:null)||solid;
}
function selectSceneItem(target){
  sceneSelection=target.kind==='part'?null:target;
  selected=target.kind==='part'?target.item.id:null;
  panel='properties';
  if(target.kind==='board')boardMoveSelection=sceneItemIndex(target);
  renderAll();
}
function deleteSceneItem(target){
  const index=sceneItemIndex(target);
  if(index<0)return false;
  const {kind,item}=target,name=sceneItemName(target);
  checkpoint('Delete '+name);
  const removedParts=new Set(),removedWires=new Set();
  if(kind==='part')removedParts.add(item.id);
  if(kind==='wire')removedWires.add(item);
  if(kind==='board'){
    const board=boardMoveSnapshot(index);
    for(const {part} of board.parts)removedParts.add(part.id);
    for(const {wire} of board.tips)removedWires.add(wire);
    boards.splice(index,1);
    for(const part of parts)if(part.board>index)part.board--;
    if(boardMoveSelection>index)boardMoveSelection--;
    boardMoveSelection=Math.max(0,Math.min(boardMoveSelection,boards.length-1));
  }
  if(kind==='note')notes.splice(index,1);
  parts=parts.filter(part=>!removedParts.has(part.id));
  wires=wires.filter(wire=>!removedWires.has(wire)&&!removedParts.has(wire.aPort?.part)&&!removedParts.has(wire.bPort?.part));
  if(removedParts.has(selected))selected=null;
  if(sceneItemIndex(sceneSelection)<0)sceneSelection=null;
  if(!wires.includes(wireRouteEdit))wireRouteEdit=null;
  wireStart=null;
  labHover=null;
  inspectedHole=null;
  if(activePinInfo)showPinHit(null);
  renderAll();
  save();
  toast(name+' deleted. Undo to restore.');
  return true;
}

const sceneInspector=renderInspector;
renderInspector=()=>{
  const target=selectedSceneItem();
  if(panel!=='properties'||!target||target.kind==='part'){sceneInspector();return;}
  const container=$('#cw-inspector-content'),{kind,item}=target;
  const description=kind==='wire'
    ? wireEndpointLabel(item,'a')+' → '+wireEndpointLabel(item,'b')
    : kind==='board'?'Deleting this board also removes its seated parts and attached wires.':item.text;
  container.innerHTML='<span class="cw-mono">SELECTED '+kind.toUpperCase()+'</span><h3>'+escapeHTML(sceneItemName(target))+'</h3><p class="cw-inspector-sub">'+escapeHTML(description)+'</p><button type="button" class="outline cursor-interaction" id="cw-selected-scene-delete"><i data-lucide="trash-2" aria-hidden="true"></i>Delete '+kind+'</button>';
  $('#cw-selected-scene-delete').addEventListener('click',()=>{if(deleteSceneItem(target))canvas.focus({preventScroll:true});});
  iconize();
};

const contextMenu=document.createElement('div');
contextMenu.className='cw-context-menu';
contextMenu.hidden=true;
contextMenu.setAttribute('role','group');
contextMenu.setAttribute('aria-label','Circuit item actions');
const contextName=document.createElement('div');
contextName.className='cw-context-name';
const contextDelete=document.createElement('button');
contextDelete.type='button';
contextDelete.className='cursor-interaction';
contextDelete.innerHTML='<i data-lucide="trash-2" aria-hidden="true"></i><span>Delete</span>';
contextMenu.appendChild(contextName);
contextMenu.appendChild(contextDelete);
$('.cw-stage').appendChild(contextMenu);
function closeSceneMenu(focus=false){
  if(contextMenu.hidden)return;
  contextMenu.hidden=true;
  contextTarget=null;
  if(focus)canvas.focus({preventScroll:true});
}
function openSceneMenu(target,x,y){
  contextTarget=target;
  contextName.textContent=sceneItemName(target);
  contextDelete.querySelector('span').textContent='Delete '+(target.kind==='part'?'component':target.kind);
  contextMenu.hidden=false;
  const bounds=canvas.getBoundingClientRect(),menu=contextMenu.getBoundingClientRect(),padding=6;
  const left=Math.max(padding,padding-bounds.left),top=Math.max(padding,padding-bounds.top);
  const right=Math.min(bounds.width,window.innerWidth-bounds.left)-menu.width-padding;
  const bottom=Math.min(bounds.height,window.innerHeight-bounds.top)-menu.height-padding;
  contextMenu.style.left=clamp(x,left,Math.max(left,right))+'px';
  contextMenu.style.top=clamp(y,top,Math.max(top,bottom))+'px';
  contextDelete.focus({preventScroll:true});
}
canvas.addEventListener('contextmenu',event=>{
  event.preventDefault();
  closeSceneMenu();
  const bounds=canvas.getBoundingClientRect(),x=event.clientX-bounds.left,y=event.clientY-bounds.top;
  const target=pickSceneItem(x,y);
  if(target)openSceneMenu(target,x,y);
});
contextDelete.addEventListener('click',()=>{
  const target=contextTarget;
  closeSceneMenu(true);
  deleteSceneItem(target);
});
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.cw-context-menu'))closeSceneMenu();},{capture:true});
window.addEventListener('scroll',()=>closeSceneMenu(),{capture:true,passive:true});
window.addEventListener('resize',()=>closeSceneMenu());
root.addEventListener('keydown',event=>{
  if(!contextMenu.hidden&&(event.key==='Escape'||event.key==='Tab')){
    closeSceneMenu(true);
    if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();}
  }
  if(!contextMenu.hidden&&event.target===contextDelete&&(event.key==='Delete'||event.key==='Backspace')){
    event.preventDefault();
    event.stopImmediatePropagation();
    contextDelete.click();
    return;
  }
  if(event.target!==canvas||view!=='build'||!(event.key==='ContextMenu'||event.shiftKey&&event.key==='F10'))return;
  const target=selectedSceneItem();
  if(!target)return;
  event.preventDefault();
  event.stopImmediatePropagation();
  openSceneMenu(target,W/2,H/2);
},{capture:true});

function drawSceneWire(wire,points){
  const color=/^#[0-9a-f]{6}$/i.test(wire.color||'')?wire.color:power?creatorWireColor(wire):'#6e91ad';
  const isSelected=sceneSelection?.item===wire&&!selected;
  if(isSelected||wireKind(wire)==='jumper'){
    line(points,isSelected?C.orange:C.bg,solidWireWidth(wire)+1.6);
    sceneCommands.at(-1).worldWidth=BB.leadDiameter*(isSelected?2.2:1.7);
  }
  line(points,color,solidWireWidth(wire),.98);
  sceneCommands.at(-1).worldWidth=BB.leadDiameter;
}
function drawSelectedBoard(){
  if(selected||sceneSelection?.kind!=='board'||sceneItemIndex(sceneSelection)<0)return;
  const b=circuitBoardBody(sceneSelection.item);
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([x,y])=>projection([b.x+x*b.w/2,b.y+y*b.d/2,b.top]));
  if(corners.some(p=>!p.visible))return;
  ctx.beginPath();
  corners.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
  ctx.strokeStyle=C.orange;
  ctx.lineWidth=1.3;
  ctx.stroke();
}

const sketchTargetUrl='/labs/circuit/firmware/sketch-targets.json';
const desktopCompiler=globalThis.CircuitLabDesktop;
const connectorOrigin='http://127.0.0.1:43721';
const sketchSelectors={uno:true,nano:true,mega:true,attiny85:true,pico:true,esp32:true};
const sketchByteLimit=64*1024;
let sketchTargetsPromise=null,connectorCode='',connectorPopup=null,connectorReady=null;
try{connectorCode=sessionStorage.getItem('ac.circuit-lab.connector')||'';}catch{}

function sketchTargets(){
  if(!sketchTargetsPromise)sketchTargetsPromise=fetch(sketchTargetUrl).then(response=>{
    if(!response.ok)throw Error('Controller settings could not be loaded.');
    return response.json();
  }).catch(error=>{sketchTargetsPromise=null;throw error;});
  return sketchTargetsPromise;
}
function connectorMessage(win,accept,timeout,error){
  return new Promise((resolve,reject)=>{
    const finish=(callback,value)=>{clearTimeout(timer);window.removeEventListener('message',receive);callback(value);};
    const receive=event=>{
      if(event.origin===connectorOrigin&&event.source===win&&accept(event.data))finish(resolve,event.data);
    };
    const timer=setTimeout(()=>finish(reject,Error(error)),timeout);
    window.addEventListener('message',receive);
  });
}
function openConnectorPopup(){
  if(connectorPopup&&!connectorPopup.closed)connectorPopup.close();
  const win=window.open('about:blank','circuit-lab-connector','popup,width=410,height=240');
  if(!win)throw Error('Allow the Circuit Lab Connector window, then choose Connect again.');
  connectorPopup=win;
  connectorReady=connectorMessage(win,data=>data?.type==='circuit-lab-ready',12000,'Start the Circuit Lab Connector on this computer, then choose Connect again.');
  win.location.href=connectorOrigin+'/bridge';
}
async function connectorRequest(action,code,body){
  if(desktopCompiler){
    const {ok,result,error,diagnostics}=await desktopCompiler.arduino(action,body);
    if(!ok)throw Object.assign(Error(error||'The offline compiler could not finish.'),{diagnostics});
    return result;
  }
  if(!code||!connectorPopup||connectorPopup.closed)throw Error('Start the Circuit Lab Connector, enter its pairing code and choose Connect.');
  await connectorReady;
  const win=connectorPopup,id=crypto.randomUUID();
  const response=connectorMessage(win,data=>data?.type==='circuit-lab-result'&&data.id===id,355000,'The connector timed out. Check its window and try again.');
  win.postMessage({type:'circuit-lab-command',id,action,code,body},connectorOrigin);
  const {ok,result}=await response;
  if(!ok)throw Object.assign(Error(result.error||'The connector could not finish.'),{diagnostics:result.diagnostics});
  return result;
}
function blinkSketch(target){
  return 'const int ledPin = '+target.pin+';  // '+target.pinLabel+'\n\n'+
    'void setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\n'+
    'void loop() {\n  digitalWrite(ledPin, HIGH);\n  delay(500);\n  digitalWrite(ledPin, LOW);\n  delay(500);\n}\n';
}
function trafficSketch(part){
  const seconds=part.trafficSeconds||[15,15,3];
  return `const byte lights[] = {10, 12, 11};  // Red, green, yellow
const byte durations[] = {${seconds.join(', ')}};
const byte onesPins[] = {2, 3, 4, 5};
const byte tensPins[] = {6, 7, 8, 9};

void writeDigit(const byte *pins, byte digit) {
  for (byte bit = 0; bit < 4; bit++) {
    digitalWrite(pins[bit], bitRead(digit, bit));
  }
}

void setup() {
  for (byte pin = 2; pin <= 12; pin++) pinMode(pin, OUTPUT);
}

void loop() {
  for (byte phase = 0; phase < 3; phase++) {
    for (byte index = 0; index < 3; index++) {
      digitalWrite(lights[index], index == phase);
    }
    for (byte seconds = durations[phase]; seconds > 0; seconds--) {
      writeDigit(tensPins, seconds / 10);
      writeDigit(onesPins, seconds % 10);
      delay(1000);
    }
  }
}
`;
}
function sketchInitialSource(part,target){
  if(typeof part.sketch==='string')return part.sketch;
  if(part.type==='uno'&&!part.firmwareHex&&parts.some(p=>p.id==='DS_ONES')&&parts.some(p=>p.id==='D_GREEN'))return trafficSketch(part);
  return blinkSketch(target);
}
async function installSketchFirmware(part,result){
  const bytes=Uint8Array.from(atob(result.firmware),value=>value.charCodeAt(0));
  const type=part.type;
  let hex,ref;
  if(isAVRArduinoBoard(part)||type==='attiny85'){
    hex=new TextDecoder().decode(bytes);
    if(type==='attiny85'){
      await CircuitProcessors.ensure(type);
      new CircuitTiny.TinyRuntime(hex,part);
    }else new CircuitAVR.UnoRuntime(hex,undefined,type);
  }else{
    await CircuitProcessors.ensure(type);
    if(type==='pico')new CircuitPico.PicoRuntime(bytes,part);
    else CircuitESP.validateBIN(bytes);
    ref=await CircuitProcessors.storeImage(bytes,'Sketch.'+result.extension,type);
  }
  if(!parts.includes(part))throw Error('The controller was removed before the compile finished.');
  checkpoint('Upload sketch to '+part.id);
  delete part.firmwareHex;
  delete part.firmwareRef;
  if(ref)part.firmwareRef=ref;
  else part.firmwareHex=hex;
  forgetControllerRuntime(part.id);
  creatorReset();
  renderAll();
  save();
}

function drawArduinoUserLEDs(){
  if(!power||!layers.displays)return;
  const locations={uno:[-17,-19,3.1],nano:[-14,-3,2.2],mega:[-33,-18,3.1]};
  for(const part of parts){
    const position=locations[part.type],pin=labResult?.readings[part.id]?.pins.D13;
    if(!position||pin?.logic!==1&&pin?.logic!=='1')continue;
    const point=projection(local(part,...position.map(value=>value*BB.unitsPerMM)));
    if(!point.visible||point.k<.13)continue;
    const radius=Math.max(1.4,point.k*4.3),glow=ctx.createRadialGradient(point.x,point.y,0,point.x,point.y,radius*2.8);
    glow.addColorStop(0,'#ffb34d99');glow.addColorStop(1,'#ffb34d00');
    ctx.fillStyle=glow;
    ctx.fillRect(point.x-radius*2.8,point.y-radius*2.8,radius*5.6,radius*5.6);
    ctx.fillStyle='#ffe6a6';
    ctx.fillRect(point.x-radius,point.y-radius*.55,radius*2,radius*1.1);
  }
}

async function openCircuitSketch(part){
  const available=parts.filter(p=>sketchSelectors[p.type]);
  if(!available.length){toast('Place a programmable microcontroller to open its code editor.');return;}
  if(!available.includes(part))part=available[0];
  let targets;
  try{targets=await sketchTargets();}catch(error){toast(error.message);return;}
  if(!parts.includes(part))return;
  const target=targets[part.type];
  const boardOptions=available.map(p=>'<option value="'+escapeHTML(p.id)+'"'+(p===part?' selected':'')+'>'+escapeHTML(p.id+' / '+targets[p.type].name)+'</option>').join('');
  openUtility('MICROCONTROLLER / SKETCH',target.name,'Edit, verify and upload Arduino C++.',`
    <div class="cw-sketch">
      <div class="cw-sketch-toolbar">
        <label class="cw-field">Controller<select id="cw-sketch-device">${boardOptions}</select></label>
        <div class="cw-sketch-actions">
          <button type="button" id="cw-sketch-verify" class="outline"><i data-lucide="check-check" aria-hidden="true"></i>Verify</button>
          <button type="button" id="cw-sketch-sim" class="primary"><i data-lucide="play" aria-hidden="true"></i>Upload to simulator</button>
          <button type="button" id="cw-sketch-hardware" class="outline"><i data-lucide="plug" aria-hidden="true"></i>Upload via USB</button>
        </div>
      </div>
      <div class="cw-sketch-grid">
        <section class="cw-sketch-editor">
          <div class="cw-sketch-file"><label for="cw-sketch-code">Sketch.ino</label><span aria-hidden="true">ARDUINO C++</span></div>
          <div class="cw-sketch-text"><pre id="cw-sketch-lines" aria-hidden="true"></pre><textarea id="cw-sketch-code" maxlength="${sketchByteLimit}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea></div>
          <div class="cw-sketch-editor-footer"><span id="cw-sketch-position">Ln 1, Col 1</span><div><button type="button" id="cw-sketch-example" class="outline">Load Blink</button> <button type="button" id="cw-sketch-download" class="outline">Download .ino</button></div></div>
        </section>
        <div class="cw-sketch-setup">
          ${desktopCompiler?`<div class="cw-sketch-connector">
            <h4>Offline compiler</h4>
            <p class="cw-inspector-sub">The Arduino board tools are included in this app.</p>
            <a href="/desktop/" target="_blank">Offline guide ↗</a>
          </div>`:`<div class="cw-sketch-connector">
            <h4>Arduino connector</h4>
            <p class="cw-inspector-sub">Start the connector on this computer to compile and use USB.</p>
            <label class="cw-field">Pairing code<input id="cw-sketch-code-key" type="password" autocomplete="off" spellcheck="false"></label>
            <div class="cw-sketch-actions"><button type="button" id="cw-sketch-connect" class="outline">Connect</button><a href="/labs/circuit/connector/" target="_blank" rel="noopener">Setup guide ↗</a></div>
          </div>`}
          <details class="cw-details" id="cw-sketch-usb">
            <summary>USB board</summary>
            <p class="cw-inspector-sub">${escapeHTML(part.type==='attiny85'&&part.div8===0?target.usb.replace('factory 1 MHz clock','8 MHz internal clock'):target.usb)}</p>
            <label class="cw-field">Port<select id="cw-sketch-port"><option value="">Choose a port</option></select></label>
            ${part.type==='nano'?'<label class="cw-sketch-checkbox"><input type="checkbox" id="cw-sketch-old-bootloader"> Old bootloader</label>':''}
            <button type="button" id="cw-sketch-refresh" class="outline">Refresh ports</button>
          </details>
          ${part.type==='uno'||controllerFirmwareInfo[part.type]?'<button type="button" id="cw-sketch-options" class="outline">Examples &amp; firmware options</button>':''}
        </div>
      </div>
      <section class="cw-sketch-console">
        <div class="cw-sketch-file"><span>OUTPUT</span><span id="cw-sketch-status" role="status">Ready</span></div>
        <pre id="cw-sketch-log" aria-label="Compiler and upload output" tabindex="0"></pre>
      </section>
    </div>`);
  const editor=$('#cw-sketch-code'),lines=$('#cw-sketch-lines'),position=$('#cw-sketch-position');
  const status=$('#cw-sketch-status'),log=$('#cw-sketch-log'),key=$('#cw-sketch-code-key'),port=$('#cw-sketch-port'),usb=$('#cw-sketch-usb');
  const controls=Array.from($('.cw-sketch').querySelectorAll('button,select,input,textarea'));
  let detectedPorts=[],busy=false;
  editor.value=sketchInitialSource(part,target);
  if(key)key.value=connectorCode;
  function editorPosition(){
    const prefix=editor.value.slice(0,editor.selectionStart),line=prefix.split('\n').length;
    position.textContent='Ln '+line+', Col '+(prefix.length-prefix.lastIndexOf('\n'));
  }
  function editorLines(){
    const total=editor.value.split('\n').length;
    lines.textContent=Array.from({length:total},(_,i)=>i+1).join('\n');
    lines.scrollTop=editor.scrollTop;
    editorPosition();
  }
  function rememberSketch(){
    if(parts.includes(part)&&part.sketch!==editor.value&&new TextEncoder().encode(editor.value).length<=sketchByteLimit){
      part.sketch=editor.value;
      save();
    }
  }
  const report=(message,details='',isError=false)=>{
    status.textContent=message;
    status.dataset.state=isError?'error':'ready';
    log.textContent=details;
  };
  async function execute(progress,action){
    if(busy)return;
    busy=true;
    const previous=controls.map(control=>control.disabled);
    controls.forEach(control=>control.disabled=true);
    report(progress);
    try{await action();}
    catch(error){report(error.message,error.diagnostics||'',true);}
    finally{controls.forEach((control,i)=>control.disabled=previous[i]);busy=false;}
  }
  async function refreshPorts(){
    const data=await connectorRequest('ports',connectorCode),previous=detectedPorts[Number(port.value)-1];
    detectedPorts=data.ports;
    port.innerHTML='<option value="">Choose a port</option>'+detectedPorts.map((device,i)=>{
      const label=device.boards.map(board=>board.name).join(', ')||device.label;
      return '<option value="'+(i+1)+'">'+escapeHTML(device.address+' · '+label)+'</option>';
    }).join('');
    const index=previous&&detectedPorts.findIndex(device=>device.address===previous.address&&device.protocol===previous.protocol);
    if(Number.isInteger(index)&&index>=0)port.value=String(index+1);
    return detectedPorts.length;
  }
  function runSketch(mode){
    const source=editor.value;
    if(!source.trim()){report('Enter an Arduino sketch first.','',true);return;}
    const device=detectedPorts[Number(port.value)-1];
    if(mode==='usb'&&!device){
      usb.open=true;
      report('Refresh ports and choose the board or programmer connected by USB.',target.usb,true);
      return;
    }
    rememberSketch();
    execute(mode==='usb'?'Compiling and uploading via USB…':'Compiling for '+target.name+'…',async()=>{
      const result=await connectorRequest(mode==='usb'?'upload':'compile',connectorCode,{
        board:part.type,source,...(part.type==='attiny85'?{clockMHz:part.div8===0?8:1}:{}),
        ...(device&&mode==='usb'?{port:device.address,protocol:device.protocol,oldBootloader:!!$('#cw-sketch-old-bootloader')?.checked}:{})
      });
      if(mode==='sim')await installSketchFirmware(part,result);
      report(mode==='usb'?'USB upload verified':mode==='sim'?(power?'Uploaded to simulator':'Uploaded. Connect power and run the circuit.'):'Compilation succeeded',result.diagnostics);
    });
  }
  editor.addEventListener('input',editorLines);
  editor.addEventListener('change',rememberSketch);
  for(const event of ['click','keyup','select'])editor.addEventListener(event,editorPosition);
  editor.addEventListener('scroll',()=>{lines.scrollTop=editor.scrollTop;});
  $('#cw-sketch-device').addEventListener('change',event=>{rememberSketch();openCircuitSketch(parts.find(p=>p.id===event.target.value));});
  $('#cw-sketch-connect')?.addEventListener('click',()=>execute('Checking the local connector…',async()=>{
    const code=key.value.trim();
    if(!code)throw Error('Enter the pairing code from the connector window.');
    openConnectorPopup();
    const result=await connectorRequest('status',code);
    if(result.version!==1)throw Error('Download the current Circuit Lab Connector.');
    connectorCode=code;
    try{sessionStorage.setItem('ac.circuit-lab.connector',code);}catch{}
    report('Connector ready',result.cli);
  }));
  $('#cw-sketch-refresh').addEventListener('click',()=>execute('Checking USB ports…',async()=>{
    const count=await refreshPorts();
    report(count?count+' port'+(count===1?'':'s')+' available':'No USB ports found',count?'':target.usb);
  }));
  $('#cw-sketch-example').addEventListener('click',()=>{editor.value=blinkSketch(target);rememberSketch();editorLines();editor.focus();});
  $('#cw-sketch-download').addEventListener('click',()=>{rememberSketch();download('Sketch.ino',editor.value,'text/plain;charset=utf-8');});
  $('#cw-sketch-verify').addEventListener('click',()=>runSketch('verify'));
  $('#cw-sketch-sim').addEventListener('click',()=>runSketch('sim'));
  $('#cw-sketch-hardware').addEventListener('click',()=>runSketch('usb'));
  $('#cw-sketch-options')?.addEventListener('click',()=>{
    rememberSketch();
    if(part.type==='uno')openUnoProgram(part);
    else if(controllerFirmwareInfo[part.type])openControllerProgram(part);
  });
  editorLines();
}

const sketchButton=document.createElement('button');
sketchButton.type='button';
sketchButton.id='cw-open-sketch';
sketchButton.className='outline cursor-interaction';
sketchButton.innerHTML='<i data-lucide="monitor" aria-hidden="true"></i>Code';
sketchButton.setAttribute('aria-label','Open microcontroller code editor');
$('#cw-wire-colors').insertAdjacentElement('afterend',sketchButton);
sketchButton.addEventListener('click',()=>openCircuitSketch(selectedPart()));
const preSketchInspector=renderInspector;
renderInspector=()=>{
  preSketchInspector();
  const part=selectedPart();
  if(!part||panel!=='properties'||!sketchSelectors[part.type])return;
  const button=$('#cw-uno-program')||$('#cw-controller-program')||document.createElement('button');
  if(!button.id){
    button.type='button';
    button.className='outline';
    button.id='cw-component-sketch';
    $('#cw-inspector-content').appendChild(button);
  }
  // Replace the registered firmware handler while keeping the inspector button in place.
  const codeButton=button.cloneNode(false);
  codeButton.innerHTML='<i data-lucide="monitor" aria-hidden="true"></i>Code editor';
  button.replaceWith(codeButton);
  codeButton.addEventListener('click',()=>openCircuitSketch(part));
  iconize();
};

// Geometry is uploaded on edits; camera motion updates uniforms and annotations.
let blueprintGPU=null,gpuSurface=null,staticBatch=null,dynamicBatch=null,staticGeometryKey='',dynamicGeometryKey='',renderRequest=0,lastPresentedResult=null;
const nativeWorldDrawing=drawWorld,nativeResize=resize,nativeCommandDrawing=drawCommand;
const liveGeometryTypes=new Set(['led','rgb','seven','matrix','rgbmatrix','module','probe','servo']);
for(const def of globalThis.CircuitDevices?.all()||[])if(def.dynamic)liveGeometryTypes.add(def.type);
function gpuBoard(board,index){const profile=boardProfile(board);if(profile.external){controller({x:board.x,y:board.y,r:0},board.type);return;}box(board.x,board.y,-8.5*BB.unitsPerMM,profile.halfX*2,profile.halfY*2,8.5*BB.unitsPerMM,C.top,C.ink);const pads=boardHoleData(board,index);if(!profile.railOnly)for(const y of[-9,9])line([[board.x-profile.halfX+9,board.y+y,.5],[board.x+profile.halfX-9,board.y+y,.5]],C.line,.7);
  const groups=new Map();for(const h of pads){const s=BB.holeSize/2;face([[h.x-s,h.y-s,h.z],[h.x+s,h.y-s,h.z],[h.x+s,h.y+s,h.z],[h.x-s,h.y+s,h.z]],C.void,'#6f8ba0',.55);if(!groups.has(h.group))groups.set(h.group,[]);groups.get(h.group).push(h);}
  for(const group of groups.values()){const h=group[0];if(h.kind==='rail'){const y=h.y+(h.rail.includes('+')?-6:6);line([[h.x-5,y,.7],[group.at(-1).x+5,y,.7]],h.rail.includes('+')?'#a5856d':'#547f9e',1);}if(layers.xray)line(group.map(h=>[h.x,h.y,1]),'#82a9c4',2,.65);}
  if(layers.labels&&!profile.railOnly){const start=sceneCommands.length,origin=-(profile.cols-1)*BB.pitch/2;for(let i=0;i<profile.cols;i+=5)for(const y of[-82,82])text3(String(i+1),[board.x+origin+i*BB.pitch,board.y+y,1],C.dim,10);for(let row=0;row<10;row++)text3(BB.letters[row],[board.x-profile.halfX+9,board.y+BB.rows[row],1],C.dim,10);for(let i=start;i<sceneCommands.length;i++)sceneCommands[i].minZoom=.68;}
  if(layers.labels)for(const rail of new Set(pads.filter(h=>h.kind==='rail').map(h=>h.rail))){const h=pads.find(h=>h.rail===rail);text3(rail.includes('+')?'+':'−',[board.x-profile.halfX+8,h.y,1],rail.includes('+')?C.orange:C.blue,12);}
}
function gpuLeads(part){const diameter=(globalThis.CircuitDevices?.get(part.type)?.leadDiameter||.5)*BB.unitsPerMM;for(const pin of footprint(part)){const root=pin.root,points=[local(part,...root),local(part,pin.x,pin.y,Math.max(3,root[2]*.55)),local(part,pin.x,pin.y,layers.xray?BB.tipZ:BB.surface)];line(points,C.ink,1);sceneCommands.at(-1).worldWidth=diameter;circle3(...local(part,pin.x,pin.y,BB.surface+.1),diameter*.52,C.ink,.6);}}
function recordModel(part){const start=sceneCommands.length;genericPart(part);if(part.type==='chip'){if(!sceneCommands.slice(start).some(c=>c.kind==='text'&&c.text===(part.code||'IC')))text3(part.code||'IC',local(part,0,0,23),C.ink,11);if(!sceneCommands.slice(start).some(c=>c.kind==='text'&&c.text==='DIP-'+(part.pins||14)))text3('DIP-'+(part.pins||14),local(part,0,8,23),C.dim,6);}for(let i=start;i<sceneCommands.length;i++)sceneCommands[i].owner=part.id;}
function liveGeometrySignature(){return JSON.stringify([power,layers.displays,parts.filter(p=>liveGeometryTypes.has(p.type)).map(p=>{const r=labResult?.readings[p.id],channels=r?.channels||{};return[p.id,p.lightColor,Object.entries(channels).map(([key,v])=>[key,Math.round(lightBrightness(v)*1000)]),r?.angle==null?null:Math.round(r.angle*100),r?.pins.IN?.logic,r?.deviceKey];})]);}
function collectStaticGeometry(){sceneCommands=[];for(let i=0;i<boards.length;i++){const start=sceneCommands.length;gpuBoard(boards[i],i);for(let n=start;n<sceneCommands.length;n++)sceneCommands[n].floor=n<start+5?-3:-2;}if(layers.jumpers)for(const wire of wires){const points=solidWirePath(wire);if(points.length<2)continue;drawSceneWire(wire,points);for(const side of['a','b']){const end=wireEndpoint(wire,side);if(end)circle3(end[0],end[1],Math.max(BB.surface,end[2]),BB.leadDiameter*.52,C.ink,.65);}}for(const part of parts){if(!liveGeometryTypes.has(part.type))recordModel(part);gpuLeads(part);}const commands=sceneCommands;sceneCommands=[];return commands;}
function collectLiveGeometry(){sceneCommands=[];for(const part of parts)if(liveGeometryTypes.has(part.type))recordModel(part);const commands=sceneCommands;sceneCommands=[];return commands;}
const blueprintTextCache=new Map();
function paintBlueprintText(command){const point=projection(command.point),scale=command.owner?Math.min(1,Math.round(point.k*8)/8):1,size=command.worldFontSize?Math.min(28,Math.round(command.worldFontSize*point.k)):(command.kind==='unoPinLabel'?6:command.size||11)*scale;if(size<4.5)return;const color=command.color||C.ink,align=command.align||'center',key=[command.text,size,color,dpr].join('|');let tile=blueprintTextCache.get(key);if(!tile){const image=document.createElement('canvas'),c=image.getContext('2d'),font='400 '+size+'px ui-monospace,Consolas,monospace';c.font=font;const width=Math.ceil(c.measureText(command.text).width)+6,height=Math.ceil(size*1.8)+6;image.width=Math.ceil(width*dpr);image.height=Math.ceil(height*dpr);c.setTransform(dpr,0,0,dpr,0,0);c.font=font;c.fillStyle=color;c.textAlign='left';c.textBaseline='middle';c.fillText(command.text,3,height/2);tile={image,width,height,textWidth:width-6};if(blueprintTextCache.size>4096)blueprintTextCache.clear();blueprintTextCache.set(key,tile);}ctx.save();ctx.translate(point.x,point.y);if(command.kind==='unoPinLabel'){const direction=projection(command.direction);ctx.rotate(Math.atan2(direction.y-point.y,direction.x-point.x));}const offset=align==='left'?0:align==='right'?-tile.textWidth:-tile.textWidth/2;ctx.drawImage(tile.image,offset-3,-tile.height/2,tile.width,tile.height);ctx.restore();}
function renderTextCommands(commands){for(const command of commands){if(command.minZoom&&camera.zoom<command.minZoom)continue;if(command.point&&!projection(command.point).visible)continue;const owner=command.owner&&parts.find(p=>p.id===command.owner);if(owner?.type==='chip'&&command.kind==='text'){const size=physicalBody(owner).w*projection(command.point).k;if(size<(command.text.startsWith('DIP-')?70:45))continue;}if(command.kind==='text'||command.kind==='unoPinLabel')paintBlueprintText(command);else{if(command.kind==='segmentDisplay')command.scale=projection(command.window[0]).k;nativeCommandDrawing(command);}}}
function renderCircuitAnnotations(){
  drawSelectedBoard();
  drawArduinoUserLEDs();
  if(layers.labels){const boxes=[];ctx.font='400 10px ui-monospace,monospace';for(const part of [...parts].sort((a,b)=>Number(b.id===selected)-Number(a.id===selected))){if(['supply','uno'].includes(part.type)||part.type==='resistor'&&part.id!==selected&&camera.zoom<.9)continue;const q=projection([part.x,part.y,55]),a=projection([part.x,part.y,35]);if(!q.visible)continue;const box={x:q.x+11,y:q.y-23,w:part.id.length*6.5+5,h:19};if(part.id!==selected&&boxes.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y))continue;boxes.push(box);ctx.strokeStyle=part.id===selected?C.orange:'#667f93';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(q.x+10,q.y-8);ctx.lineTo(q.x+30,q.y-8);ctx.stroke();ctx.textAlign='left';ctx.fillStyle=part.id===selected?C.orange:C.dim;ctx.fillText(part.id,q.x+13,q.y-13);}}
  for(const part of parts.filter(p=>p.type==='supply')){const body=physicalBody(part);if((body.w||body.radius*2)*projection([part.x,part.y,body.top]).k<42)continue;for(const port of externalPorts(part)){const q=projection(port.point);ctx.font='12px ui-monospace,monospace';ctx.fillStyle=port.label==='+'?C.orange:C.blue;ctx.textAlign='center';ctx.fillText(port.label==='+'?'+':'−',q.x,q.y-10);}const q=projection([part.x,part.y,48]);ctx.font='11px ui-monospace,monospace';ctx.textAlign='center';ctx.fillStyle=labResult?.power?.supplies.some(s=>s.id===part.id)?C.orange:C.dim;ctx.fillText(labResult?.power?.supplies.some(s=>s.id===part.id)?'CONNECTED':'WIRE + AND −',q.x,q.y-11);}
  if(activeTool==='wire'||selectedPart()?.type==='logicinput')for(const part of parts)for(const port of externalPorts(part)){const q=projection(port.point);if(!q.visible)continue;ctx.strokeStyle=C.orange;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(q.x,q.y,4.5,0,tau);ctx.stroke();ctx.font='11px ui-monospace,monospace';ctx.fillStyle=C.ink;ctx.textAlign='center';ctx.fillText(port.label,q.x,q.y-10);}
  if(layers.hidden&&selectedPart()){ctx.font='11px ui-monospace,monospace';ctx.fillStyle=C.orange;ctx.textAlign='center';for(const pin of worldContacts(selectedPart())){const q=projection(pin.point);ctx.fillText(pin.label,q.x,q.y+12);}}
  if(labHover&&(activeTool==='wire'||layers.nets)||layers.nets&&inspectedHole){const target=labHover||inspectedHole,graph=prepareCircuit().scene.graph,root=graph.find(target.group);for(const h of graph.pads)if(graph.find(h.group)===root){const q=projection([h.x,h.y,1]);ctx.strokeStyle=C.orange;ctx.lineWidth=1;ctx.beginPath();ctx.arc(q.x,q.y,3.2,0,tau);ctx.stroke();}}
  if(layers.notes)for(const note of notes){const q=projection([note.x,note.y,5]);ctx.fillStyle='#0c2239';ctx.strokeStyle=C.orange;ctx.lineWidth=.8;ctx.fillRect(q.x,q.y-25,113,25);ctx.strokeRect(q.x,q.y-25,113,25);ctx.fillStyle=C.ink;ctx.font='11px DM Sans,sans-serif';ctx.textAlign='left';ctx.fillText(note.text.slice(0,17),q.x+7,q.y-9);}
  if(wireStart){const q=projection([wireStart.x,wireStart.y,wireStart.z??2]);ctx.strokeStyle=C.orange;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(q.x,q.y,7,0,tau);ctx.stroke();}
  if(wireRouteEdit&&wires.includes(wireRouteEdit)&&wireRouteEdit.waypoint){const w=wireRouteEdit.waypoint,a=wireEndpoint(wireRouteEdit,'a'),b=wireEndpoint(wireRouteEdit,'b'),q=projection([w[0],w[1],wireKind(wireRouteEdit)==='jumper'?Math.max(a[2],b[2])+45:BB.surface+4]);ctx.fillStyle=C.orange;ctx.strokeStyle=C.bg;ctx.lineWidth=2;ctx.beginPath();ctx.arc(q.x,q.y,7,0,tau);ctx.fill();ctx.stroke();}
  drawCompass();
}
function renderCircuitFrame(){
  creatorRefresh();if(!blueprintGPU||blueprintGPU.lost){if(gpuSurface)gpuSurface.hidden=true;nativeWorldDrawing();lastPresentedResult=labResult;return;}
  ctx.clearRect(0,0,W,H);if(view==='schematic'){gpuSurface.hidden=true;drawSchematic();worldDirty=false;lastPresentedResult=labResult;return;}gpuSurface.hidden=false;
  const key=(preparedCircuit?.signature||labSignature)+'|'+JSON.stringify([selected,sceneSelection?.kind==='wire'?sceneItemIndex(sceneSelection):-1,power,layers.xray,layers.labels,layers.jumpers]);
  if(key!==staticGeometryKey){blueprintGPU.update(staticBatch,collectStaticGeometry());staticGeometryKey=key;dynamicGeometryKey='';}
  const live=liveGeometrySignature();if(live!==dynamicGeometryKey){blueprintGPU.update(dynamicBatch,collectLiveGeometry());dynamicGeometryKey=live;}
  blueprintGPU.render([staticBatch,dynamicBatch],circuitCamera(),layers.xray);renderTextCommands(staticBatch.overlay);renderTextCommands(dynamicBatch.overlay);renderCircuitAnnotations();holes=allBoardHoles();worldDirty=false;lastPresentedResult=labResult;
  if(activePinInfo)refreshPinTooltip();
}
function requestCircuitFrame(){worldDirty=true;if(renderRequest)return;renderRequest=requestAnimationFrame(()=>{renderRequest=0;const changed=lastPresentedResult!==labResult;renderCircuitFrame();if(changed)updateReadings();});}
if(globalThis.CircuitBlueprintCanvas){try{gpuSurface=document.createElement('canvas');let software=true;if(typeof WebGL2RenderingContext!=='undefined'&&globalThis.CircuitBlueprintGPU){try{blueprintGPU=new globalThis.CircuitBlueprintGPU(gpuSurface);const gl=blueprintGPU.gl,info=gl.getExtension('WEBGL_debug_renderer_info'),name=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'';software=/swiftshader|llvmpipe|software|softpipe/i.test(name);root.dataset.graphicsDriver=software?'software':'hardware';if(software){gl.getExtension('WEBGL_lose_context')?.loseContext();gpuSurface=document.createElement('canvas');}}catch{software=true;gpuSurface=document.createElement('canvas');}}if(software)blueprintGPU=new globalThis.CircuitBlueprintCanvas(gpuSurface);gpuSurface.className='cw-gpu-surface';gpuSurface.setAttribute('aria-hidden','true');$('.cw-stage').insertBefore(gpuSurface,canvas);staticBatch=blueprintGPU.batch();dynamicBatch=blueprintGPU.batch();blueprintGPU.onLost=()=>{gpuSurface.hidden=true;root.dataset.renderer='canvas';requestCircuitFrame();};blueprintGPU.onRestore=()=>{staticBatch=blueprintGPU.batch();dynamicBatch=blueprintGPU.batch();staticGeometryKey='';dynamicGeometryKey='';root.dataset.renderer='webgl2';requestCircuitFrame();};root.dataset.renderer=blueprintGPU.mode||'webgl2';}catch(error){root.dataset.rendererError=error.message;gpuSurface?.remove();gpuSurface=null;blueprintGPU=null;root.dataset.renderer='canvas';}}
if(blueprintGPU){
  document.fonts?.ready.then(()=>{blueprintTextCache.clear();requestCircuitFrame();}).catch(()=>{});
  drawWorld=requestCircuitFrame;
  resize=()=>{const rect=canvas.getBoundingClientRect(),nextW=Math.max(1,rect.width),nextH=rect.height||486,nextDpr=Math.min(devicePixelRatio||1,2);if(W!==nextW||H!==nextH||dpr!==nextDpr||canvas.width!==Math.round(nextW*nextDpr)){W=nextW;H=nextH;dpr=nextDpr;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);gpuSurface.width=canvas.width;gpuSurface.height=canvas.height;}else if(gpuSurface.width!==canvas.width||gpuSurface.height!==canvas.height){gpuSurface.width=canvas.width;gpuSurface.height=canvas.height;}const sw=scope.clientWidth;if(scope.width!==Math.round(sw*dpr)){scope.width=Math.max(1,Math.round(sw*dpr));scope.height=Math.round(142*dpr);sc.setTransform(dpr,0,0,dpr,0,0);}requestCircuitFrame();drawScope();};
  const exportOverlay=canvas.toDataURL.bind(canvas);canvas.toDataURL=(...args)=>{if(!blueprintGPU||blueprintGPU.lost)return exportOverlay(...args);if(renderRequest){cancelAnimationFrame(renderRequest);renderRequest=0;}renderCircuitFrame();const copy=document.createElement('canvas');copy.width=canvas.width;copy.height=canvas.height;const c=copy.getContext('2d');if(!gpuSurface.hidden)c.drawImage(gpuSurface,0,0);c.drawImage(canvas,0,0);return copy.toDataURL(...args);};
  let pinHitCamera='';const originalPinHit=pinHitAt;pinHitAt=(x,y)=>{const key=staticGeometryKey+'|'+JSON.stringify([camera,W,H]);if(key!==pinHitCamera){rebuildPinHits();pinHitCamera=key;}return originalPinHit(x,y);};
  tick=now=>{raf=0;if(!power||paused||!visible||document.hidden)return;if(lastFrame)creatorAdvance(Math.min((now-lastFrame)/1000,.25)*simSpeed);lastFrame=now;if(worldDirty||labResult!==lastPresentedResult)requestCircuitFrame();drawScope();if(now-lastUiDraw>200){updateReadings();lastUiDraw=now;}if(power&&!paused)raf=requestAnimationFrame(tick);};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&renderRequest){cancelAnimationFrame(renderRequest);renderRequest=0;}else if(!document.hidden)requestCircuitFrame();});
}

// The worker owns running simulation state. Main-thread solves remain available
// for explicit verification, initial preview and environments without workers.
let simulationActor=null,simulationFault='',workerElectricalKey='',workerPendingReset=true;
const workerTraffic=new Map(),workerDrives=new Map();
const electricalKeyMemo=new WeakMap();
function circuitElectricalKey(scene){let value=electricalKeyMemo.get(scene);if(value===undefined){value=JSON.stringify(scene.parts.map(part=>{const p={...part};for(const key of['x','y','r','board','fit','lightColor','text','name','description','icon','category','physical'])delete p[key];return p;}));electricalKeyMemo.set(scene,value);}return value;}
const workerLocalRefresh=creatorRefresh,workerLocalAdvance=creatorAdvance,workerLocalReset=creatorReset,workerLocalDrives=unoCircuitDrives,workerLocalPower=setPower;
unoCircuitDrives=part=>workerDrives.get(part.id)||(simulationActor&&!isAVRArduinoBoard(part)&&isCircuitController(part)?{}:workerLocalDrives(part));
function sendWorkerAdvance(){const a=simulationActor;if(!a?.ready||a.busy||!a.config)return;const elapsed=Math.min(paused ? .05 : parts.some(p=>p.type==='esp32') ? .005 : .1,a.pending);if(elapsed<=1e-9)return;a.pending-=elapsed;a.busy=true;a.worker.postMessage({type:'advance',version:a.version,elapsed,scope:labScope});}
async function configureWorker(scene,reset){const a=simulationActor;if(!a)return;const version=++a.version;a.pending=reset?0:a.pending;a.busy=true;a.config=null;try{const firmwareImages=scene.parts.some(p=>p.firmwareRef)?await CircuitProcessors.hydrate(scene.parts):{};if(a.version!==version)return;a.config={type:'configure',version,scene:{parts:scene.parts,boardNodes:scene.boardNodes,ground:scene.ground,requireBenchSupply:scene.requireBenchSupply},reset,scope:labScope,firmwareImages:Object.fromEntries(Object.entries(firmwareImages).filter(([hash])=>!a.images.has(hash)))};if(a.ready){a.worker.postMessage(a.config);for(const hash of Object.keys(a.config.firmwareImages))a.images.add(hash);}}catch(error){if(a.version!==version)return;a.busy=false;a.pending=0;power=false;paused=true;cancelAnimationFrame(raf);raf=0;simulationFault=error.message;renderAll();toast(error.message);}}
creatorRefresh=(force=false)=>{if(!simulationActor)return workerLocalRefresh(force);const prepared=prepareCircuit(),key=circuitElectricalKey(prepared.scene),reset=workerPendingReset||!labSignature;
  if(!reset&&key===workerElectricalKey&&labResult){labSignature=prepared.signature;return labResult;}
  const previousTopology=labTopology,result=workerLocalRefresh(force);workerElectricalKey=key;workerPendingReset=false;configureWorker(prepared.scene,reset||previousTopology!==labTopology);return result;
};
creatorReset=()=>{workerPendingReset=true;workerElectricalKey='';workerTraffic.clear();workerDrives.clear();if(simulationActor)simulationActor.pending=0;workerLocalReset();};
creatorAdvance=elapsed=>{if(!simulationActor){const result=workerLocalAdvance(elapsed);if(parts.some(p=>expansionDevices?.get(p.type)?.physicalInitial))queuePhysicalSave();return result;}creatorRefresh();if(!labResult?.power.ready)return;const delta=Math.max(0,Math.min(.25,elapsed));simulationActor.pending=paused?delta:Math.min(.2,simulationActor.pending+delta);sendWorkerAdvance();};
setPower=on=>{simulationFault='';if(!on&&simulationActor)simulationActor.pending=0;workerLocalPower(on);};
if(typeof Worker!=='undefined'){
  try{const worker=new Worker('/labs/circuit/simulation-worker.js?v=10e621cae02c');simulationActor={worker,ready:false,busy:false,pending:0,version:0,config:null,images:new Set()};root.dataset.simulation='worker';
    worker.onmessage=event=>{const message=event.data,a=simulationActor;if(!a)return;if(message.type==='ready'){a.ready=true;if(a.config){a.busy=true;worker.postMessage(a.config);for(const hash of Object.keys(a.config.firmwareImages||{}))a.images.add(hash);}return;}if(message.version!==a.version)return;
      if(message.type==='error'){simulationFault=message.message;a.pending=0;a.busy=false;power=false;paused=true;cancelAnimationFrame(raf);raf=0;renderAll();toast(message.message);return;}
      if(message.type!=='snapshot')return;for(const[id,value]of Object.entries(message.physical||{})){const p=parts.find(p=>p.id===id),state=p&&componentPhysicalState(p);if(state)Object.assign(state,value);}if(Object.keys(message.physical||{}).length)queuePhysicalSave();a.busy=false;simTime=message.time;if(message.result){labResult={...message.result,power:circuitSupplyDomains(prepareCircuit().scene)};}
      workerTraffic.clear();workerDrives.clear();for(const[id,state]of Object.entries(message.controllers||{})){if(state.traffic)workerTraffic.set(id,state.traffic);workerDrives.set(id,state.drives);}
      if(message.scope===labScope.part+'.'+labScope.pin&&message.trace?.length){labTrace.push(...message.trace);if(labTrace.length>3500)labTrace.splice(0,labTrace.length-3500);}
      if(message.result){drawWorld();updateReadings();}if(!paused&&a.pending>1e-9)sendWorkerAdvance();
    };
    worker.onerror=event=>{event.preventDefault();simulationFault='The simulation worker stopped. Reload Circuit Lab to restart it.';root.dataset.simulation='stopped';power=false;paused=true;simulationActor.pending=0;simulationActor.busy=false;cancelAnimationFrame(raf);raf=0;renderAll();toast(simulationFault);};
  }catch{simulationActor=null;root.dataset.simulation='main';}
}
const workerReadings=updateReadings;updateReadings=()=>{workerReadings();if(simulationFault)setText('#cw-status-text','SIMULATION PAUSED · '+simulationFault);};

const visual={lineWeight:1};
initializeCreator();storageStatus(validStoredScene(circuitStore.widgetState?.privateContent)?'Restored from this device':'Saved on this device');new ResizeObserver(()=>resize()).observe($('.cw-stage'));new ResizeObserver(()=>{const rect=scope.getBoundingClientRect();if(rect.width)resize();}).observe(scope);

})();

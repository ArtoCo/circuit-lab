'use strict';

const fs = require('node:fs');
const path = require('node:path');

const packageDir = __dirname;
const work = path.dirname(packageDir);
const source = path.join(work, '../outputs/portfolio/labs/circuit');
const content = path.join(packageDir, 'site');
const circuit = path.join(content, 'labs/circuit');
const guide = path.join(content, 'desktop');
const build = path.join(packageDir, '.build');
const fonts = path.join(circuit, 'fonts');
const documents = [['desktop.html', 'index.html'], ['desktop.css', 'guide.css'], ['THIRD-PARTY.md', 'THIRD-PARTY.md']];

fs.mkdirSync(circuit, { recursive: true });
fs.mkdirSync(guide, { recursive: true });
fs.cpSync(source, circuit, { recursive: true });
for (const [input, output] of documents) fs.copyFileSync(path.join(packageDir, input), path.join(guide, output));
fs.copyFileSync(path.join(work, 'circuit-lab-connector.cjs'), path.join(packageDir, 'arduino-service.cjs'));
fs.copyFileSync(path.join(build, 'circuit-lab.ico'), path.join(circuit, 'desktop-icon.ico'));
fs.mkdirSync(fonts, { recursive: true });
for (const font of ['dm-sans.ttf', 'space-grotesk.ttf', 'dm-sans-OFL.txt', 'space-grotesk-OFL.txt']) {
  fs.copyFileSync(path.join(build, 'fonts', font), path.join(fonts, font));
}
fs.writeFileSync(path.join(fonts, 'offline.css'), [
  "@font-face{font-family:'DM Sans';src:url('./dm-sans.ttf') format('truetype');font-weight:100 1000;font-display:swap}",
  "@font-face{font-family:'Space Grotesk';src:url('./space-grotesk.ttf') format('truetype');font-weight:300 700;font-display:swap}"
].join('\n'));

const index = path.join(circuit, 'index.html');
let html = fs.readFileSync(index, 'utf8');
html = html.replace(/^\s*<link[^\n]*https:\/\/fonts\.(?:googleapis|gstatic)\.com[^\n]*>\r?\n/gm, '');
html = html.replace('</head>', '  <link rel="stylesheet" href="/labs/circuit/fonts/offline.css">\n</head>');
html = html.replace('Circuit Lab — AC Portfolio', 'Circuit Lab');
html = html.replace(/<a class="cw-back" href="\/#circuit-lab">.*?<\/a>/s,
  '<a href="/desktop/" class="cw-back" target="_blank">Offline guide ↗</a>');
fs.writeFileSync(index, html);
console.log('Staged the Circuit Lab with local examples, device engines and fonts.');

'use strict';

const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { createReadStream, createWriteStream } = require('node:fs');
const fs = require('node:fs/promises');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');

async function main() {
  const [, , archiveInput, decoderInput] = process.argv;
  if (!archiveInput || !decoderInput) throw Error('Pass the prepared 7z app archive and its Windows 7-Zip extractor.');
  const archive = path.resolve(archiveInput);
  const decoder = path.resolve(decoderInput);
  const build = path.join(__dirname, '.build');
  const release = path.join(build, 'windows-setup');
  await fs.mkdir(release, { recursive: true });

  const format = Buffer.alloc(6);
  const file = await fs.open(archive);
  try { await file.read(format, 0, format.length, 0); }
  finally { await file.close(); }
  if (format.toString('hex') !== '377abcaf271c') throw Error('The app archive is not a 7z file.');
  execFileSync(decoder, ['t', '-bso0', '-bsp0', archive], { windowsHide: true, stdio: 'inherit' });

  const compiler = path.join(process.env.SystemRoot, 'Microsoft.NET', 'Framework64', 'v4.0.30319', 'csc.exe');
  const stub = path.join(release, 'setup-stub.exe');
  const toolLicenses = path.dirname(path.dirname(decoder));
  execFileSync(compiler, ['/nologo', '/target:winexe', '/platform:x64', '/optimize+',
    '/reference:System.Windows.Forms.dll', '/reference:System.Drawing.dll', '/reference:Microsoft.CSharp.dll',
    '/resource:' + path.join(toolLicenses, 'LICENSE.txt') + ',7-Zip-LICENSE.txt',
    '/resource:' + path.join(toolLicenses, 'COPYING') + ',7-Zip-COPYING.txt',
    '/win32icon:' + path.join(build, 'circuit-lab.ico'), '/out:' + stub, path.join(__dirname, 'InstallCircuitLab.cs')],
  { windowsHide: true, stdio: 'inherit' });

  const target = path.join(release, 'Circuit Lab Setup.exe');
  const temporary = target + '.incoming';
  const footer = Buffer.alloc(64);
  footer.write('CLABSETUPWIN64V1', 0, 'ascii');
  const [decoderInfo, archiveInfo] = await Promise.all([fs.stat(decoder), fs.stat(archive)]);
  footer.writeBigInt64LE(BigInt(decoderInfo.size), 16);
  footer.writeBigInt64LE(BigInt(archiveInfo.size), 24);

  async function* bytes() {
    yield* createReadStream(stub);
    const sha = createHash('sha256');
    for (const filename of [decoder, archive]) {
      for await (const chunk of createReadStream(filename)) {
        sha.update(chunk);
        yield chunk;
      }
    }
    sha.digest().copy(footer, 32);
    yield footer;
  }

  await pipeline(Readable.from(bytes()), createWriteStream(temporary));
  await fs.rename(temporary, target);
  execFileSync(target, ['--verify'], { windowsHide: true });
  console.log('Verified standalone setup at ' + target);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });

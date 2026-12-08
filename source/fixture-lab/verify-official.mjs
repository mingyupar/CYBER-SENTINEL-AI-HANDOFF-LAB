import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {verifyBytes} from './engine.mjs';
import {hashes,packageId} from './official-hashes.mjs';
const dir=process.argv[2];
if(!dir){console.error('Usage: node fixture-lab/verify-official.mjs <extracted-package-root>');process.exit(2)}
let bad=0;for(const [path,hash] of Object.entries(hashes)){try{const ok=await verifyBytes(await readFile(resolve(dir,path)),hash);console.log(ok?'PASS':'FAIL',path);if(!ok)bad++}catch{console.log('FAIL missing/unreadable',path);bad++}}
console.log(`${packageId}: ${Object.keys(hashes).length-bad}/${Object.keys(hashes).length} byte hashes matched`);process.exitCode=bad?1:0;

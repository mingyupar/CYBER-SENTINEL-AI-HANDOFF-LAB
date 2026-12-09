import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { verifyBytes, runOfficialSequences } from './engine.mjs';
import { hashes, packageId } from './official-hashes.mjs';

const dir = process.argv[2];
const outPath = process.argv[3] || 'source/fixture-lab/official-replay-result.json';

if (!dir) {
  console.error('Usage: node source/fixture-lab/replay-official.mjs <extracted-package-root> [out-json]');
  process.exit(2);
}

const hashChecks = [];
let bad = 0;

for (const [relPath, expectedHash] of Object.entries(hashes)) {
  try {
    const buf = await readFile(resolve(dir, relPath));
    const ok = await verifyBytes(buf, expectedHash);
    hashChecks.push({ path: relPath, expected: expectedHash, matched: ok });
    if (!ok) bad++;
  } catch {
    hashChecks.push({ path: relPath, expected: expectedHash, matched: false });
    bad++;
  }
}

if (bad > 0) {
  console.error(`${packageId}: hash mismatch (${17 - bad}/17). Aborting official JSON replay.`);
  process.exit(1);
}

const fixtureFiles = [
  'fixtures/normal-d1-a.json',
  'fixtures/normal-d1-b.json',
  'fixtures/normal-d2.json',
  'fixtures/timeout.json',
  'fixtures/auth-401.json',
  'fixtures/rate-429.json',
  'fixtures/offline.json',
  'fixtures/schema-break.json',
  'fixtures/recover-d2.json'
];

const fixturesById = {};
for (const f of fixtureFiles) {
  const parsed = JSON.parse(await readFile(resolve(dir, f), 'utf8'));
  fixturesById[parsed.fixture_id] = parsed;
}

const replayReport = runOfficialSequences(fixturesById);
const output = {
  package_id: packageId,
  verified_files: hashChecks.length,
  all_hashes_matched: true,
  generated_at_utc: new Date().toISOString(),
  replay: replayReport
};

await writeFile(resolve(outPath), JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(`${packageId}: 17/17 hashes matched; official 9-fixture replay ${replayReport.passed_steps}/${replayReport.total_steps} passed -> ${outPath}`);
process.exitCode = replayReport.all_passed ? 0 : 1;


import assert from 'node:assert/strict';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const root = new URL('../', import.meta.url);
const compiled = await build({
  entryPoints: [fileURLToPath(new URL('components/systemcore/terminal-model.ts', root))],
  bundle: true, format: 'esm', write: false,
});
const {practiceCommand, profiles} = await import('data:text/javascript;base64,' + Buffer.from(compiled.outputFiles[0].text).toString('base64'));

test('practice shell shows success, missing files and distinct exit statuses', () => {
  assert.deepEqual(practiceCommand('pwd', 'basics', 0), {kind: 'output', text: '/lab', exit: 0});
  assert.match(practiceCommand('ls', 'can', 0).text, /inventory.csv/);
  assert.equal(practiceCommand('cat inventory.csv', 'can', 0).text, profiles.can.files['inventory.csv']);
  assert.equal(practiceCommand('cat ../inventory.csv', 'can', 0).exit, 1);
  assert.equal(practiceCommand('cat constructor', 'can', 0).exit, 1);
  assert.equal(practiceCommand('echo $?', 'can', 1).text, '1');
  assert.equal(practiceCommand('whoami', 'can', 0).exit, 127);
  assert.equal(practiceCommand('python', 'can', 0).kind, 'python');
});

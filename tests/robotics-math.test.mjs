import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../lib/robotics-math.ts', import.meta.url), 'utf8');
const {outputText} = ts.transpileModule(source, {compilerOptions: {target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ES2020}});
const {swerveStates, gearOutput} = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('a 12T to 36T reduction conserves ideal mechanical power', () => {
  const result = gearOutput(12, 36, 120);
  assert.equal(result.rpm, 40);
  assert.equal(result.idealTorqueMultiplier, 3);
  assert.equal(result.rpm * result.idealTorqueMultiplier, 120);
});

test('pure translation points all four swerve wheels in the commanded direction', () => {
  for (const {speed, angle} of swerveStates(0, 1, 0)) {
    assert.equal(speed, 1);
    assert.equal(angle, Math.PI / 2);
  }
});

test('pure rotation gives tangential velocities and equal wheel speeds', () => {
  const states = swerveStates(0, 0, 1);
  for (const state of states) {
    assert.ok(Math.abs(state.x * state.vx + state.y * state.vy) < 1e-10);
    assert.equal(state.speed, states[0].speed);
  }
  assert.equal(states[0].vx, -states[3].vx);
  assert.equal(states[0].vy, -states[3].vy);
});

test('combined commands desaturate wheel speeds without changing directions', () => {
  const states = swerveStates(1, 1, 1);
  assert.equal(Math.max(...states.map(state => state.speed)), 1);
  for (const state of states) assert.equal(state.angle, Math.atan2(1 + state.x, 1 - state.y));
});

test('zero commands stop all wheel vectors', () => {
  assert.ok(swerveStates(0, 0, 0).every(state => state.speed === 0));
});

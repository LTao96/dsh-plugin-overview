import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('DSH compatibility is declared in top-level engines.dsh', () => {
  assert.equal(typeof manifest.engines?.dsh, 'string');
  assert.equal(manifest.engines.dsh, '>=0.2.1-rc.1 <0.5.0-0');
  assert.equal(manifest.dsh?.engines, undefined);
});

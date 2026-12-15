import assert from 'node:assert/strict';
import test from 'node:test';

import { bundleCompatibility, normalizeUpdateVersion, summarizeUpdateCheck } from '../index.js';

test('bundle compatibility reads plugin-manager errors', () => {
  assert.equal(bundleCompatibility(null).status, 'unknown');
  assert.equal(bundleCompatibility({}).status, 'ok');
  const incompatible = bundleCompatibility({
    error: {
      code: 'incompatible-version',
      incompatible: [{
        runtimeVersion: '0.3.0-rc.2',
        requirements: { dsh: '>=0.4.0' },
      }],
    },
  });
  assert.equal(incompatible.status, 'incompatible');
  assert.equal(incompatible.runtimeVersion, '0.3.0-rc.2');
  assert.deepEqual(incompatible.requirements, { dsh: '>=0.4.0' });
  const failed = bundleCompatibility({ error: { code: 'missing-dependency', diagnostic: 'boom' } });
  assert.equal(failed.status, 'error');
  assert.match(failed.message, /missing-dependency/);
  assert.match(failed.message, /boom/);
});

test('update summary prefers the newest stable compatible version', () => {
  const summary = summarizeUpdateCheck({
    status: 'listed',
    installed: '1.0.0',
    omitted: 5,
    versions: [
      { version: '2.0.0-rc.1', prerelease: true, tags: ['next'] },
      { version: '2.0.0', tags: ['latest'], bundle: true },
      { version: '1.9.0', deprecated: 'broken' },
      {
        version: '1.8.0',
        incompatible: { runtimeVersion: '0.3.0-rc.2', requirements: { dsh: '>=0.4.0' } },
      },
    ],
  }, 'example-plugin', '0.9.0');
  assert.equal(summary.status, 'listed');
  assert.equal(summary.installed, '1.0.0');
  assert.equal(summary.latest.version, '2.0.0-rc.1');
  assert.equal(summary.latestCompatible.version, '2.0.0');
  assert.equal(summary.newerCount, 9);
  assert.equal(summary.versions.length, 4);
});

test('a prerelease is still offered when no stable compatible version exists', () => {
  const summary = summarizeUpdateCheck({
    status: 'listed',
    versions: [{ version: '2.0.0-beta.1', prerelease: true }],
  }, 'example-plugin', '1.0.0');
  assert.equal(summary.latestCompatible.version, '2.0.0-beta.1');
});

test('refused checks keep a readable reason and version normalization drops junk', () => {
  const refused = summarizeUpdateCheck({
    status: 'refused',
    problem: 'not-updatable',
    reason: 'linked plugin',
  }, 'example-plugin', '1.0.0');
  assert.equal(refused.status, 'refused');
  assert.equal(refused.problem, 'not-updatable');
  assert.equal(refused.reason, 'linked plugin');
  assert.equal(refused.installed, '1.0.0');
  assert.equal(normalizeUpdateVersion({ version: '' }), null);
  assert.deepEqual(normalizeUpdateVersion({ version: '1.0.0', tags: ['latest', 42] }).tags, ['latest']);
});

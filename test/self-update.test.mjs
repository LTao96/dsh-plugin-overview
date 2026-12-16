import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { buildData } from '../index.js';

test('buildData reports self metadata separately and keeps self out of the rows', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dsh-overview-self-'));
  const home = join(root, '.dsh');
  const profile = join(home, 'profiles', 'desktop');
  const pkgDir = join(profile, 'node_modules', 'dsh-plugin-overview');
  mkdirSync(pkgDir, { recursive: true });
  writeFileSync(join(profile, 'package.json'), JSON.stringify({
    name: 'desktop',
    dependencies: { 'dsh-plugin-overview': '^0.2.9' },
  }));
  writeFileSync(join(pkgDir, 'package.json'), JSON.stringify({
    name: 'dsh-plugin-overview',
    version: '0.2.9',
  }));
  const previousHome = process.env.DSH_HOME;
  const previousProfile = process.env.DSH_PROFILE_DIR;
  process.env.DSH_HOME = home;
  process.env.DSH_PROFILE_DIR = profile;
  try {
    const data = await buildData({
      pluginManager: {
        listPlugins: async () => [],
        listBundles: async () => [],
      },
    });
    assert.deepEqual(data.self, {
      packageName: 'dsh-plugin-overview',
      version: '0.2.9',
      source: '^0.2.9',
    });
    assert.equal(data.rows.some((row) => row.packageName === 'dsh-plugin-overview'), false);
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    if (previousProfile === undefined) delete process.env.DSH_PROFILE_DIR;
    else process.env.DSH_PROFILE_DIR = previousProfile;
    rmSync(root, { recursive: true, force: true });
  }
});

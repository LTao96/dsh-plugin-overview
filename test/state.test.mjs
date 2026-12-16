import assert from 'node:assert/strict';
import test from 'node:test';

import { isVisualPackage, normalizeEnabled, normalizeState, summarizeUpdateCheck } from '../index.js';

test('defaults keep automatic AI summaries off', () => {
  const state = normalizeState(null);
  assert.equal(state.settings.autoSummary, false);
  assert.deepEqual(state.panel, { order: [], hidden: [] });
  assert.deepEqual(state.notes, {});
  assert.deepEqual(state.groups, {});
  assert.deepEqual(state.groupOrder, []);
});

test('normalization keeps notes, groups and explicit opt-in', () => {
  const state = normalizeState({
    settings: { autoSummary: true },
    notes: {
      alpha: { text: 'one line', source: 'manual', version: '1.0.0' },
      beta: 'legacy string',
    },
    groups: { tools: ['alpha', 'alpha', 'missing'] },
    groupOrder: ['tools'],
  });
  assert.equal(state.settings.autoSummary, true);
  assert.equal(state.notes.alpha.text, 'one line');
  assert.equal(state.notes.alpha.source, 'manual');
  assert.equal(state.notes.beta.text, 'legacy string');
  assert.deepEqual(state.groups.tools, ['alpha', 'missing']);
  assert.deepEqual(state.groupOrder, ['tools']);
});

test('panel layout survives normalization and drops junk', () => {
  const state = normalizeState({
    panel: {
      order: ['插件', '插件市场', '插件', '', 42, ' 启动台 '],
      hidden: ['启动台', '启动台', null],
    },
  });
  assert.deepEqual(state.panel.order, ['插件', '插件市场', '启动台']);
  assert.deepEqual(state.panel.hidden, ['启动台']);
});

test('bundle disabled wins over stale enabled loader rows', () => {
  assert.equal(normalizeEnabled({ enabled: false }, [{ enabled: true }], undefined), false);
  assert.equal(normalizeEnabled({ enabled: true }, [{ enabled: false }], undefined), false);
  assert.equal(normalizeEnabled({ enabled: true }, [{ enabled: true }], undefined), true);
  assert.equal(normalizeEnabled(undefined, [], { enabled: false }), false);
});

test('visual detection does not depend on a fixed package list', () => {
  assert.equal(isVisualPackage('some-community-skin', {}), true);
  assert.equal(isVisualPackage('@scope/dsh-wallpaper-engine', {}), true);
  assert.equal(isVisualPackage('dsh-sync', {}), false);
  assert.equal(isVisualPackage('beauticode-dsh', {}), true);
});

test('update summary only flags versions newer than the installed one', () => {
  const listed = {
    status: 'listed',
    installed: '0.2.8',
    versions: [
      { version: '0.2.9', prerelease: false, tags: ['latest'] },
      { version: '0.2.8', prerelease: false },
    ],
    omitted: 0,
  };
  const newer = summarizeUpdateCheck(listed, 'dsh-plugin-overview', '0.2.8');
  assert.equal(newer.latestCompatible.version, '0.2.9');
  assert.equal(newer.updateAvailable, true);

  const current = summarizeUpdateCheck({
    ...listed,
    versions: [{ version: '0.2.8', prerelease: false }],
  }, 'dsh-plugin-overview', '0.2.8');
  assert.equal(current.updateAvailable, false);

  const prerelease = summarizeUpdateCheck({
    ...listed,
    versions: [{ version: '0.2.9-rc.1', prerelease: true }],
  }, 'dsh-plugin-overview', '0.2.8');
  assert.equal(prerelease.latestCompatible.version, '0.2.9-rc.1');
  assert.equal(prerelease.updateAvailable, true);

  const incompatible = summarizeUpdateCheck({
    ...listed,
    versions: [{ version: '0.3.0', incompatible: { requirements: { dsh: '^0.3.0' } } }],
  }, 'dsh-plugin-overview', '0.2.8');
  assert.equal(incompatible.latestCompatible, null);
  assert.equal(incompatible.updateAvailable, false);
});

import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';
import { apply } from '../index.js';

function tempProfile() {
  const root = mkdtempSync(join(tmpdir(), 'dsh-overview-panel-'));
  const home = join(root, '.dsh');
  const profile = join(home, 'profiles', 'desktop');
  mkdirSync(profile, { recursive: true });
  writeFileSync(join(profile, 'package.json'), JSON.stringify({ name: 'desktop', dependencies: {} }));
  process.env.DSH_HOME = home;
  process.env.DSH_PROFILE_DIR = profile;
  return { root, home, profile };
}

function mountRoutes() {
  const routes = new Map();
  const ctx = {
    effect(callback, label) {
      if (label === 'plugin-overview: routes') callback();
    },
    webServer: {
      register(route) {
        routes.set(route.path, route.handler);
        return () => {};
      },
    },
  };
  apply(ctx);
  return routes;
}

async function request(handler, method, body) {
  const req = Readable.from(body === undefined ? [] : [JSON.stringify(body)]);
  req.method = method;
  const res = {
    status: 0,
    payload: '',
    writeHead(status) { this.status = status; },
    end(text) { this.payload = text; },
  };
  await handler(req, res);
  return { status: res.status, body: JSON.parse(res.payload) };
}

test('panel layout is persisted by the host and survives a restart', async () => {
  const { root, home } = tempProfile();
  try {
    const routes = mountRoutes();
    const panel = routes.get('/plugin-overview/panel');
    assert.ok(panel, 'panel route should be registered');

    const initial = await request(panel, 'GET');
    assert.equal(initial.status, 200);
    assert.deepEqual(initial.body.panel, { order: [], hidden: [] });

    const saved = await request(panel, 'POST', {
      order: ['插件', '插件市场', '插件', ' 启动台 '],
      hidden: ['启动台', '启动台', null],
    });
    assert.equal(saved.status, 200);
    assert.deepEqual(saved.body.panel, { order: ['插件', '插件市场', '启动台'], hidden: ['启动台'] });

    const disk = JSON.parse(readFileSync(join(home, 'plugin-overview', 'state.json'), 'utf8'));
    assert.deepEqual(disk.panel, { order: ['插件', '插件市场', '启动台'], hidden: ['启动台'] });

    // A new process/module instance reads the same state file.
    const restarted = mountRoutes().get('/plugin-overview/panel');
    const reloaded = await request(restarted, 'GET');
    assert.deepEqual(reloaded.body.panel, { order: ['插件', '插件市场', '启动台'], hidden: ['启动台'] });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

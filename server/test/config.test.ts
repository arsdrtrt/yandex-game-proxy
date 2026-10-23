import { test } from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { createHmac } from 'node:crypto';
import { configRoutes } from '../src/routes/config.js';
import type { AppConfig } from '../src/types.js';

function makeCfg(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    port: 3000,
    host: '127.0.0.1',
    logLevel: 'silent',
    proxySecret: 'a'.repeat(24),
    gameHost: 'game.test',
    exitHost: 'exit.test',
    exitUuid: '00000000-0000-0000-0000-000000000001',
    requireSignature: false,
    signSecret: 'b'.repeat(32),
    ...overrides,
  };
}

test('GET /api/client/config rejects without auth', async () => {
  const app = Fastify();
  await app.register(configRoutes, { prefix: '/api', cfg: makeCfg() });
  const res = await app.inject({ method: 'GET', url: '/api/client/config' });
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.json(), { error: 'unauthorized' });
  await app.close();
});

test('GET /api/client/config returns valid vless URL', async () => {
  const app = Fastify();
  const cfg = makeCfg();
  await app.register(configRoutes, { prefix: '/api', cfg });
  const res = await app.inject({
    method: 'GET',
    url: '/api/client/config',
    headers: { authorization: 'Bearer player-x' },
  });
  assert.equal(res.statusCode, 200);
  const body = res.json() as { playerId: string; gameHost: string; vless: string };
  assert.equal(body.playerId, 'player-x');
  assert.equal(body.gameHost, 'game.test');
  assert.ok(body.vless.startsWith(`vless://${cfg.exitUuid}@game.test:443?`));
  assert.ok(body.vless.includes('security=tls'));
  assert.ok(body.vless.includes(`path=%2Ftunnel%2F${cfg.proxySecret}`));
  await app.close();
});

test('GET /api/client/config enforces signature when required', async () => {
  const app = Fastify();
  const cfg = makeCfg({ requireSignature: true });
  await app.register(configRoutes, { prefix: '/api', cfg });

  const noSig = await app.inject({
    method: 'GET',
    url: '/api/client/config',
    headers: { authorization: 'Bearer player-x' },
  });
  assert.equal(noSig.statusCode, 401);
  assert.deepEqual(noSig.json(), { error: 'invalid_signature' });

  const sig = createHmac('sha256', cfg.signSecret).update('player-x').digest('hex');
  const withSig = await app.inject({
    method: 'GET',
    url: '/api/client/config',
    headers: {
      authorization: 'Bearer player-x',
      'x-signature': sig,
    },
  });
  assert.equal(withSig.statusCode, 200);
  await app.close();
});
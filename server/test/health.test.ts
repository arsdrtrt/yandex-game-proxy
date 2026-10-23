import { test } from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { healthRoutes } from '../src/routes/health.js';

test('GET /healthz returns ok', async () => {
  const app = Fastify();
  await app.register(healthRoutes);
  const res = await app.inject({ method: 'GET', url: '/healthz' });
  assert.equal(res.statusCode, 200);
  const body = res.json() as { ok: boolean; ts: number };
  assert.equal(body.ok, true);
  assert.equal(typeof body.ts, 'number');
  await app.close();
});

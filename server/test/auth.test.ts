import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { verifyPlayerSignature } from '../src/auth.js';

test('valid signature passes', () => {
  const secret = 'test-secret';
  const playerId = 'player-42';
  const sig = createHmac('sha256', secret).update(playerId).digest('hex');
  assert.equal(verifyPlayerSignature(playerId, sig, secret), true);
});

test('wrong signature fails', () => {
  assert.equal(verifyPlayerSignature('player-42', 'deadbeef', 'test-secret'), false);
});

test('signature for different player fails', () => {
  const secret = 'test-secret';
  const sig = createHmac('sha256', secret).update('player-1').digest('hex');
  assert.equal(verifyPlayerSignature('player-2', sig, secret), false);
});

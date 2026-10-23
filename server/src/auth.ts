import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyPlayerSignature(
  playerId: string,
  signature: string,
  secret: string
): boolean {
  const expected = createHmac('sha256', secret).update(playerId).digest('hex');
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

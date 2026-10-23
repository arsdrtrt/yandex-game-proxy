import type { FastifyInstance } from 'fastify';
import { verifyPlayerSignature } from '../auth.js';
import type { AppConfig } from '../types.js';

interface Opts { cfg: AppConfig; }

export async function configRoutes(
  app: FastifyInstance,
  opts: Opts
): Promise<void> {
  const { cfg } = opts;

  app.get('/client/config', async (req, reply) => {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) {
      reply.code(401);
      return { error: 'unauthorized' };
    }
    const playerId = auth.slice(7).trim();
    if (!playerId) {
      reply.code(401);
      return { error: 'empty_player_id' };
    }

    if (cfg.requireSignature) {
      const sig = req.headers['x-signature'];
      if (
        typeof sig !== 'string' ||
        !verifyPlayerSignature(playerId, sig, cfg.signSecret)
      ) {
        reply.code(401);
        return { error: 'invalid_signature' };
      }
    }

    const path = `/tunnel/${cfg.proxySecret}`;
    const params = new URLSearchParams({
      encryption: 'none',
      security: 'tls',
      sni: cfg.gameHost,
      type: 'ws',
      host: cfg.gameHost,
      path,
    });
    const vlessUrl =
      `vless://${cfg.exitUuid}@${cfg.gameHost}:443?${params.toString()}#Beacon`;

    req.log.info({ playerId }, 'issued client config');
    return { playerId, gameHost: cfg.gameHost, vless: vlessUrl };
  });
}

import 'dotenv/config';
import type { AppConfig } from './types.js';

export function loadConfig(): AppConfig {
  const env = process.env;

  const cfg: AppConfig = {
    port: Number(env.PORT ?? 3000),
    host: env.HOST ?? '127.0.0.1',
    logLevel: env.LOG_LEVEL ?? 'info',
    proxySecret: env.PROXY_SECRET ?? '',
    gameHost: env.GAME_HOST ?? 'game.example.com',
    exitHost: env.EXIT_HOST ?? 'exit1.example.org',
    exitUuid: env.EXIT_UUID ?? '',
    requireSignature: (env.REQUIRE_PLAYER_SIGNATURE ?? 'false') === 'true',
    signSecret: env.PLAYER_SIGN_SECRET ?? '',
  };

  if (cfg.proxySecret.length < 24) {
    throw new Error('PROXY_SECRET must be >= 24 characters');
  }
  if (!cfg.exitUuid || cfg.exitUuid === '00000000-0000-0000-0000-000000000000') {
    throw new Error('EXIT_UUID must be a real UUID (not the example)');
  }
  if (cfg.requireSignature && cfg.signSecret.length < 16) {
    throw new Error('PLAYER_SIGN_SECRET must be >= 16 chars');
  }

  return cfg;
}

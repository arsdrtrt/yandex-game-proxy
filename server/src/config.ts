import { config as loadEnv } from 'dotenv';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import type { AppConfig } from './types.js';

// .env лежит в корне репо. tsx может менять import.meta.url,
// поэтому ищем файл от process.cwd() — надёжнее.
const candidates = [
  resolve(process.cwd(), '.env'),           // если запуск из корня репо
  resolve(process.cwd(), '../.env'),        // если запуск из server/
  resolve(process.cwd(), '../../.env'),     // если запуск из server/src/
];
const envPath = candidates.find((p) => existsSync(p));
if (envPath) {
  loadEnv({ path: envPath });
  console.log(`[config] loaded .env from ${envPath}`);
} else {
  console.warn(`[config] .env not found, tried:\n  ${candidates.join('\n  ')}`);
}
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

import Fastify from 'fastify';
import cors from '@fastify/cors';
import { loadConfig } from './config.js';
import { healthRoutes } from './routes/health.js';
import { configRoutes } from './routes/config.js';

const cfg = loadConfig();
const app = Fastify({ logger: { level: cfg.logLevel } });

await app.register(cors, { origin: false });
await app.register(healthRoutes);
await app.register(configRoutes, { prefix: '/api', cfg });

const shutdown = async (signal: string) => {
  app.log.info({ signal }, 'shutting down');
  await app.close();
  process.exit(0);
};
process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));

await app.listen({ port: cfg.port, host: cfg.host });
app.log.info(
  { port: cfg.port, host: cfg.host, requireSignature: cfg.requireSignature },
  'control plane ready'
);

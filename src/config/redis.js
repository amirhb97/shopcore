import { createClient } from 'redis';

import { env } from './env.js';
import { logger } from './logger.js';

export const redisClient = createClient({
  socket: {
    host: env.redis.host,
    port: env.redis.port,
  },

  password: env.redis.password,
});

redisClient.on('error', (error) => {
  logger.error(
    { err: error },
    'Redis client error'
  );
});

redisClient.on('reconnecting', () => {
  logger.warn('Redis reconnecting...');
});

export async function connectRedis() {
  if (redisClient.isReady) {
    return;
  }

  await redisClient.connect();

  logger.info(
    'Redis connection established successfully'
  );
}

export async function disconnectRedis() {
  if (!redisClient.isOpen) {
    return;
  }

  await redisClient.close();

  logger.info('Redis connection closed');
}

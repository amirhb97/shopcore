import app from './app.js';

import { env } from './config/env.js';

import { logger } from './config/logger.js';

import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js';

import {
  connectRedis,
  disconnectRedis,
} from './config/redis.js';

let server;

let shuttingDown = false;

async function closeDependencies() {
  const results = await Promise.allSettled([
    disconnectRedis(),
    disconnectDatabase(),
  ]);

  results.forEach((result) => {
    if (result.status === 'rejected') {
      logger.error(
        { err: result.reason },
        'Failed to close a dependency'
      );
    }
  });
}

async function shutdown(signal) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  logger.info(
    { signal },
    'Shutdown started'
  );

  if (server?.listening) {
    await new Promise((resolve) => {
      server.close((error) => {
        if (error) {
          logger.error(
            { err: error },
            'HTTP server close failed'
          );
        }

        resolve();
      });
    });
  }

  await closeDependencies();

  logger.info('ShopCore shutdown completed');
}

async function startServer() {
  try {
    // Connect to MySQL
    await connectDatabase();

    // Connect to Redis
    await connectRedis();

    // Start HTTP Server
    server = app.listen(
      env.appPort,
      '127.0.0.1',
      () => {
        logger.info(
          { port: env.appPort },
          'ShopCore server started'
        );
      }
    );

    server.on('error', (error) => {
      logger.fatal(
        { err: error },
        'HTTP server error'
      );

      process.exitCode = 1;

      void shutdown('server-error');
    });

  } catch (error) {
    logger.fatal(
      { err: error },
      'Application startup failed'
    );

    await closeDependencies();

    process.exitCode = 1;
  }
}

process.once('SIGINT', () => {
  void shutdown('SIGINT');
});

process.once('SIGTERM', () => {
  void shutdown('SIGTERM');
});

await startServer();

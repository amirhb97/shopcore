import app from './app.js';

import { env } from './config/env.js';

const server = app.listen(env.appPort, '127.0.0.1', () => {
  console.log(
    `ShopCore server running on http://127.0.0.1:${env.appPort}`
  );
});

function shutdown() {
  console.log('Shutting down ShopCore server...');

  server.close(() => {
    console.log('Server closed successfully');
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
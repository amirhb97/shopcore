import express from 'express';

import healthRoutes from './modules/health/health.routes.js';

import {
  notFoundHandler,
} from './common/middlewares/not-found.middleware.js';

import {
  errorHandler,
} from './common/middlewares/error.middleware.js';

const app = express();

app.disable('x-powered-by');

app.use(express.json({ limit: '1mb' }));

app.use('/api/v1/health', healthRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
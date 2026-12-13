import express from 'express';

import swaggerUi from 'swagger-ui-express';

import v1Routes from './routes/v1.routes.js';

import { swaggerSpec } from './config/swagger.js';

import {
  requestLogger,
} from './common/middlewares/request-logger.middleware.js';

import {
  notFoundHandler,
} from './common/middlewares/not-found.middleware.js';

import {
  errorHandler,
} from './common/middlewares/error.middleware.js';

const app = express();

app.disable('x-powered-by');

// Request Logger
app.use(requestLogger);

// JSON Body Parser
app.use(express.json({ limit: '1mb' }));

// Swagger JSON
app.get('/api-docs.json', (req, res) => {
  return res.json(swaggerSpec);
});

// Swagger UI
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// API Version 1
app.use('/api/v1', v1Routes);

// Not Found
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

export default app;


import { randomUUID } from 'node:crypto';

import pinoHttp from 'pino-http';

import { logger } from '../../config/logger.js';

export const requestLogger = pinoHttp({
  logger,

  genReqId(req, res) {
    const requestId = randomUUID();

    res.setHeader('x-request-id', requestId);

    return requestId;
  },

  customLogLevel(req, res, error) {
    if (error || res.statusCode >= 500) {
      return 'error';
    }

    if (res.statusCode >= 400) {
      return 'warn';
    }

    return 'info';
  },

  serializers: {
    req(req) {
      return {
        id: req.id,
        method: req.method,
        url: req.url?.split('?')[0],
      };
    },

    res(res) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
});

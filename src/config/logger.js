import pino from 'pino';

import { env } from './env.js';

const options = {
  level: env.logLevel,

  timestamp: pino.stdTimeFunctions.isoTime,

  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.headers["x-api-key"]',
      '*.password',
      '*.otp',
      '*.accessToken',
      '*.refreshToken',
    ],

    censor: '[REDACTED]',
  },
};

if (env.nodeEnv === 'development') {
  options.transport = {
    target: 'pino-pretty',

    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  };
}

export const logger = pino(options);

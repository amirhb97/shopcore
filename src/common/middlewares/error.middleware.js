
import { AppError } from '../errors/app-error.js';

import {
  sendFailure,
} from '../utils/api-response.js';

import { logger } from '../../config/logger.js';

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const isAppError = error instanceof AppError;

  const isInvalidJson =
    error.type === 'entity.parse.failed';

  const isPayloadTooLarge =
    error.type === 'entity.too.large';

  let statusCode = 500;
  let message = 'Internal server error';
  let code = 'INTERNAL_SERVER_ERROR';
  let errors = [];

  if (isAppError) {
    statusCode = error.statusCode;
    code = error.code;

    if (statusCode < 500) {
      message = error.message;
      errors = error.errors;
    }
  } else if (isInvalidJson) {
    statusCode = 400;
    message = 'Invalid JSON request body';
    code = 'INVALID_JSON';
  } else if (isPayloadTooLarge) {
    statusCode = 413;
    message = 'Request body is too large';
    code = 'PAYLOAD_TOO_LARGE';
  }

  const logData = {
    err: error,
    requestId: req.id,
    method: req.method,
    url: req.originalUrl.split('?')[0],
    statusCode,
  };

  if (statusCode >= 500) {
    logger.error(logData, 'Request failed');
  } else {
    logger.warn(logData, 'Request rejected');
  }

  return sendFailure(res, {
    message,
    errors,
    statusCode,
    meta: {
      code,
      requestId: req.id || null,
    },
  });
}

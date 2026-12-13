import { AppError } from '../errors/app-error.js';

export function notFoundHandler(req, res, next) {
  next(
    new AppError('Route not found', {
      statusCode: 404,
      code: 'ROUTE_NOT_FOUND',
    })
  );
}
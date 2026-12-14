
import { AppError } from '../errors/app-error.js';

const allowedSources = ['body', 'params', 'query'];

export function validate(schema, source = 'body') {
  if (!allowedSources.includes(source)) {
    throw new Error(
      `Invalid validation source: ${source}`
    );
  }

  return function validationMiddleware(req, res, next) {
    const { error, value } = schema.validate(
      req[source],
      {
        abortEarly: false,
        convert: true,
        allowUnknown: false,
      }
    );

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.') || source,
        message: detail.message,
      }));

      return next(
        new AppError('Validation failed', {
          statusCode: 400,
          code: 'VALIDATION_ERROR',
          errors,
        })
      );
    }

    req.validated ??= {};

    req.validated[source] = value;

    return next();
  };
}

export class AppError extends Error {
  constructor(
    message,
    {
      statusCode = 500,
      code = 'INTERNAL_SERVER_ERROR',
      errors = [],
      cause,
    } = {}
  ) {
    super(
      message,
      cause ? { cause } : undefined
    );

    this.name = 'AppError';

    this.statusCode = statusCode;

    this.code = code;

    this.errors = errors;

    Error.captureStackTrace?.(
      this,
      this.constructor
    );
  }
}

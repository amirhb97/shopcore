import {
  describe,
  expect,
  it,
} from '@jest/globals';

import { AppError } from '../app-error.js';

describe('AppError', () => {

  it('should create an error with custom properties', () => {
    const error = new AppError(
      'Product not found',
      {
        statusCode: 404,
        code: 'PRODUCT_NOT_FOUND',
      }
    );

    expect(error).toBeInstanceOf(Error);

    expect(error.message).toBe('Product not found');

    expect(error.statusCode).toBe(404);

    expect(error.code).toBe('PRODUCT_NOT_FOUND');
  });

  it('should use default values', () => {
    const error = new AppError('Something failed');

    expect(error.statusCode).toBe(500);

    expect(error.code).toBe('INTERNAL_SERVER_ERROR');

    expect(error.errors).toEqual([]);
  });

});

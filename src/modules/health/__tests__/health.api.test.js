import request from 'supertest';

import {
  describe,
  expect,
  it,
} from '@jest/globals';

import app from '../../../app.js';

describe('Health API', () => {

  describe('GET /api/v1/health', () => {

    it('should return successful health response', async () => {
      const response = await request(app)
        .get('/api/v1/health')
        .expect(200);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Health check completed',

        data: {
          status: 'ok',
        },

        meta: null,
      });

      expect(
        response.headers['x-request-id']
      ).toBeDefined();
    });

    it('should return uptime when details is true', async () => {
      const response = await request(app)
        .get('/api/v1/health?details=true')
        .expect(200);

      expect(
        response.body.data.uptimeSeconds
      ).toEqual(expect.any(Number));
    });

    it('should reject invalid query parameters', async () => {
      const response = await request(app)
        .get('/api/v1/health?details=hello')
        .expect(400);

      expect(response.body.success).toBe(false);

      expect(response.body.meta.code)
        .toBe('VALIDATION_ERROR');

      expect(response.body.errors[0].field)
        .toBe('details');
    });

  });

  describe('Not Found', () => {

    it('should return 404 for an unknown route', async () => {
      const response = await request(app)
        .get('/unknown-route')
        .expect(404);

      expect(response.body.success).toBe(false);

      expect(response.body.meta.code)
        .toBe('ROUTE_NOT_FOUND');
    });

  });

});

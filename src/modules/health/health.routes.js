import { Router } from 'express';
import Joi from 'joi';

import {
  validate,
} from '../../common/middlewares/validate.middleware.js';

import {
  sendSuccess,
} from '../../common/utils/api-response.js';

import { sequelize } from '../../config/database.js';
import { redisClient } from '../../config/redis.js';

import { AppError } from '../../common/errors/app-error.js';

const router = Router();

const healthQuerySchema = Joi.object({
  details: Joi.boolean().default(false),
});

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check API health
 *     description: Checks whether the API process is running.
 *     parameters:
 *       - in: query
 *         name: details
 *         schema:
 *           type: boolean
 *         required: false
 *     responses:
 *       200:
 *         description: API is running.
 *       400:
 *         description: Invalid query parameters.
 */

router.get(
  '/',
  validate(healthQuerySchema, 'query'),
  (req, res) => {
    const data = {
      status: 'ok',
    };

    if (req.validated.query.details) {
      data.uptimeSeconds = Math.floor(process.uptime());
    }

    return sendSuccess(res, {
      message: 'Health check completed',
      data,
    });
  }
);

/**
 * @openapi
 * /health/ready:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check database and Redis readiness
 *     responses:
 *       200:
 *         description: All dependencies are ready.
 *       503:
 *         description: A dependency is unavailable.
 */

router.get('/ready', async (req, res) => {
  try {
    await Promise.all([
      sequelize.authenticate(),
      redisClient.ping(),
    ]);
  } catch (error) {
    throw new AppError(
      'One or more dependencies are unavailable',
      {
        statusCode: 503,
        code: 'DEPENDENCY_UNAVAILABLE',
        cause: error,
      }
    );
  }

  return sendSuccess(res, {
    message: 'All services are ready',

    data: {
      status: 'ready',

      dependencies: {
        mysql: 'up',
        redis: 'up',
      },
    },
  });
});

export default router;

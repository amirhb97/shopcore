'use strict';

const dotenv = require('dotenv');
const Joi = require('joi');

dotenv.config();

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),

  APP_PORT: Joi.number()
    .port()
    .default(3000),

  LOG_LEVEL: Joi.string()
    .valid(
      'trace',
      'debug',
      'info',
      'warn',
      'error',
      'fatal',
      'silent'
    )
    .default('debug'),

  MYSQL_HOST: Joi.string()
    .min(1)
    .default('127.0.0.1'),

  MYSQL_PORT: Joi.number()
    .port()
    .default(3306),

  MYSQL_DATABASE: Joi.string()
    .min(1)
    .required(),

  MYSQL_TEST_DATABASE: Joi.string()
    .min(1)
    .default('shopcore_test'),

  MYSQL_USER: Joi.string()
    .min(1)
    .required(),

  MYSQL_PASSWORD: Joi.string()
    .min(8)
    .required(),

  REDIS_HOST: Joi.string()
    .min(1)
    .default('127.0.0.1'),

  REDIS_PORT: Joi.number()
    .port()
    .default(6379),

  REDIS_PASSWORD: Joi.string()
    .min(8)
    .required(),

}).unknown(true);

const { error, value } = envSchema.validate(
  process.env,
  {
    abortEarly: false,
    convert: true,
  }
);

if (error) {
  const messages = error.details
    .map((detail) => `- ${detail.message}`)
    .join('\n');

  throw new Error(
    `Environment validation failed:\n${messages}`
  );
}

const env = Object.freeze({
  nodeEnv: value.NODE_ENV,

  appPort: value.APP_PORT,

  logLevel: value.LOG_LEVEL,

  mysql: Object.freeze({
    host: value.MYSQL_HOST,
    port: value.MYSQL_PORT,
    database: value.MYSQL_DATABASE,
    testDatabase: value.MYSQL_TEST_DATABASE,
    user: value.MYSQL_USER,
    password: value.MYSQL_PASSWORD,
  }),

  redis: Object.freeze({
    host: value.REDIS_HOST,
    port: value.REDIS_PORT,
    password: value.REDIS_PASSWORD,
  }),
});

module.exports = { env };

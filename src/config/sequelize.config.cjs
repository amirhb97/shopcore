'use strict';

const { env } = require('./env-loader.cjs');

const commonConfig = {
  username: env.mysql.user,

  password: env.mysql.password,

  host: env.mysql.host,

  port: env.mysql.port,

  dialect: 'mysql',

  timezone: '+00:00',

  logging: false,
};

module.exports = {
  development: {
    ...commonConfig,

    database: env.mysql.database,
  },

  test: {
    ...commonConfig,

    database: env.mysql.testDatabase,
  },

  production: {
    ...commonConfig,

    database: env.mysql.database,
  },
};

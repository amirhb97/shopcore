
import { Sequelize } from 'sequelize';

import { env } from './env.js';
import { logger } from './logger.js';

export const sequelize = new Sequelize(
  env.mysql.database,
  env.mysql.user,
  env.mysql.password,
  {
    host: env.mysql.host,
    port: env.mysql.port,

    dialect: 'mysql',

    timezone: '+00:00',

    define: {
      underscored: true,
      timestamps: true,
    },

    logging:
      env.nodeEnv === 'development' &&
      env.logLevel === 'debug'
        ? (sql) => logger.debug({ sql }, 'SQL Query')
        : false,

    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

export async function connectDatabase() {
  await sequelize.authenticate();

  logger.info(
    'MySQL connection established successfully'
  );
}

export async function disconnectDatabase() {
  await sequelize.close();

  logger.info('MySQL connection closed');
}

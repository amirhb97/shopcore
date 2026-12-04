import dotenv from 'dotenv';

dotenv.config();

const appPort = Number(process.env.APP_PORT || 3000);

if (!Number.isInteger(appPort) || appPort < 1 || appPort > 65535) {
  throw new Error('Invalid APP_PORT environment variable');
}

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  appPort,
  mysql: {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT),
    database: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
  },
  redis: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD,
  },
});
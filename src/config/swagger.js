
import swaggerJsdoc from 'swagger-jsdoc';

import { env } from './env.js';

const options = {
  definition: {
    openapi: '3.0.3',

    info: {
      title: 'ShopCore API',
      version: '1.0.0',
      description: 'ShopCore E-commerce Backend API',
    },

    servers: [
      {
        url: `http://127.0.0.1:${env.appPort}/api/v1`,
        description: 'Local Development Server',
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },

  apis: ['./src/modules/**/*.routes.js'],

  failOnErrors: true,
};

export const swaggerSpec = swaggerJsdoc(options);

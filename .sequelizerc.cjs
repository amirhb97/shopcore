'use strict';

const path = require('node:path');

module.exports = {
  config: path.resolve('./src/config/sequelize.config.cjs'),

  'models-path': path.resolve(
    'src/database/models'
  ),

  'migrations-path': path.resolve(
    'src/database/migrations'
  ),

  'seeders-path': path.resolve(
    'src/database/seeders'
  ),
};

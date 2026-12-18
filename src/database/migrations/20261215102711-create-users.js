
'use strict';

const { DataTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable(
      'users',
      {
        id: {
          type: DataTypes.BIGINT.UNSIGNED,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
        },

        phone: {
          type: DataTypes.STRING(16),
          allowNull: false,
          comment: 'Phone number in E.164 format',
        },

        full_name: {
          type: DataTypes.STRING(100),
          allowNull: true,
        },

        status: {
          type: DataTypes.ENUM('active', 'suspended'),
          allowNull: false,
          defaultValue: 'active',
        },

        phone_verified_at: {
          type: DataTypes.DATE(3),
          allowNull: true,
        },

        last_login_at: {
          type: DataTypes.DATE(3),
          allowNull: true,
        },

        created_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: queryInterface.sequelize.literal(
            'CURRENT_TIMESTAMP(3)'
          ),
        },

        updated_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: queryInterface.sequelize.literal(
            'CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)'
          ),
        },
      },
      {
        engine: 'InnoDB',
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci',
      }
    );

    await queryInterface.addIndex(
      'users',
      ['phone'],
      {
        unique: true,
        name: 'uq_users_phone',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
  },
};

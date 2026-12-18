'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('users', [
      {
        phone: '+15555550100',
        full_name: 'Demo User',
        status: 'active',
        phone_verified_at: now,
        last_login_at: null,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      'users',
      {
        phone: '+15555550100',
      }
    );
  },
};

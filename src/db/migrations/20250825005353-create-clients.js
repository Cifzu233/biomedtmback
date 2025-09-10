'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('clients', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      nit: { type: Sequelize.STRING(40) },
      name: { type: Sequelize.STRING(160), allowNull: false },
      address: { type: Sequelize.STRING(255) },
      phone: { type: Sequelize.STRING(60) },
      email: { type: Sequelize.STRING(160) },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addIndex('clients', ['nit']);
    await q.addIndex('clients', ['name']);
  },
  async down(q){ await q.dropTable('clients'); }
};

'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('roles', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(50), allowNull: false, unique: true }
    });
  },
  async down(q) { await q.dropTable('roles'); }
};

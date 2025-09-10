'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('files', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      ref_type: { type: Sequelize.STRING(60), allowNull: false }, // 'equipment', 'maintenance_order', etc.
      ref_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      url: { type: Sequelize.STRING(255), allowNull: false },
      name: { type: Sequelize.STRING(160) },
      mime_type: { type: Sequelize.STRING(120) },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addIndex('files', ['ref_type','ref_id']);
  },
  async down(q) { await q.dropTable('files'); }
};

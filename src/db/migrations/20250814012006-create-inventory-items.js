'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('inventory_items', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      sku: { type: Sequelize.STRING(60), unique: true },
      name: { type: Sequelize.STRING(120), allowNull: false },
      unit: { type: Sequelize.STRING(20), defaultValue: 'unid' },
      stock: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      min_stock: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      avg_cost: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addIndex('inventory_items', ['name']);
  },
  async down(q) { await q.dropTable('inventory_items'); }
};

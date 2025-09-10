'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('order_parts', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      maintenance_order_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      item_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      qty_requested: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      qty_used: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('order_parts', {
      fields: ['maintenance_order_id'],
      type: 'foreign key',
      references: { table: 'maintenance_orders', field: 'id' },
      onDelete: 'cascade', onUpdate: 'cascade'
    });
    await q.addConstraint('order_parts', {
      fields: ['item_id'],
      type: 'foreign key',
      references: { table: 'inventory_items', field: 'id' },
      onDelete: 'restrict', onUpdate: 'cascade'
    });
    await q.addIndex('order_parts', ['maintenance_order_id']);
    await q.addIndex('order_parts', ['item_id']);
  },
  async down(q) { await q.dropTable('order_parts'); }
};

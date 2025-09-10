'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('inventory_movements', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      item_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      kind: { type: Sequelize.ENUM('in','out','lock','unlock'), allowNull: false },
      qty: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      reason: { type: Sequelize.STRING(120) },
      ref_type: { type: Sequelize.STRING(60) }, // p.ej. 'maintenance_order'
      ref_id: { type: Sequelize.BIGINT.UNSIGNED },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('inventory_movements', {
      fields: ['item_id'],
      type: 'foreign key',
      references: { table: 'inventory_items', field: 'id' },
      onDelete: 'cascade', onUpdate: 'cascade'
    });
    await q.addIndex('inventory_movements', ['item_id']);
    await q.addIndex('inventory_movements', ['kind']);
    await q.addIndex('inventory_movements', ['ref_type','ref_id']);
  },
  async down(q) {
    await q.dropTable('inventory_movements');
  }
};

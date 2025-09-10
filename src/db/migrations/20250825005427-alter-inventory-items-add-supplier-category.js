'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.addColumn('inventory_items', 'supplier', { type: Sequelize.STRING(160), allowNull: true });
    await q.addColumn('inventory_items', 'category', { type: Sequelize.STRING(120), allowNull: true });
    await q.addIndex('inventory_items', ['supplier'], { name: 'idx_items_supplier' });
    await q.addIndex('inventory_items', ['category'], { name: 'idx_items_category' });
  },
  async down(q) {
    await q.removeIndex('inventory_items', 'idx_items_supplier');
    await q.removeIndex('inventory_items', 'idx_items_category');
    await q.removeColumn('inventory_items', 'supplier');
    await q.removeColumn('inventory_items', 'category');
  }
};

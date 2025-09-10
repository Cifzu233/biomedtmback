'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.addColumn('maintenance_orders', 'customer_id', {
      type: Sequelize.BIGINT.UNSIGNED, allowNull: true
    });
    await q.addConstraint('maintenance_orders', {
      fields: ['customer_id'],
      type: 'foreign key',
      name: 'fk_mo_client',
      references: { table: 'clients', field: 'id' },
      onDelete: 'set null', onUpdate: 'cascade'
    });
    await q.addIndex('maintenance_orders', ['customer_id'], { name: 'idx_mo_client' });
  },
  async down(q) {
    await q.removeConstraint('maintenance_orders', 'fk_mo_client');
    await q.removeColumn('maintenance_orders', 'customer_id');
  }
};

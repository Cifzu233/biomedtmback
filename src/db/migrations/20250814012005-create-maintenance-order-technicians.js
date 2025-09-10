'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('maintenance_order_technicians', {
      maintenance_order_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      technician_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false }
    });

    await q.addConstraint('maintenance_order_technicians', {
      fields: ['maintenance_order_id'],
      type: 'foreign key',
      name: 'fk_mo_tech_order',   // 👈 nombre corto
      references: { table: 'maintenance_orders', field: 'id' },
      onDelete: 'cascade', onUpdate: 'cascade'
    });

    await q.addConstraint('maintenance_order_technicians', {
      fields: ['technician_id'],
      type: 'foreign key',
      name: 'fk_mo_tech_technician',  // 👈 nombre corto
      references: { table: 'technicians', field: 'id' },
      onDelete: 'restrict', onUpdate: 'cascade'
    });

    await q.addConstraint('maintenance_order_technicians', {
      fields: ['maintenance_order_id','technician_id'],
      type: 'unique',
      name: 'uniq_mo_technician'
    });

    await q.addIndex('maintenance_order_technicians', ['technician_id'], { name: 'idx_mo_technician' });
  },
  async down(q) { await q.dropTable('maintenance_order_technicians'); }
};

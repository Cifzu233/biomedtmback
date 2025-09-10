'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('maintenance_orders', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      equipment_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      type: { type: Sequelize.ENUM('correctivo','preventivo','predictivo'), allowNull: false },
      priority: { type: Sequelize.ENUM('baja','media','alta','critica'), defaultValue: 'media' },
      state_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      hospital_name: { type: Sequelize.STRING(160) },  // opcional: dato hospital
      order_number: { type: Sequelize.STRING(60) },    // opcional: número de OS
      scheduled_for: { type: Sequelize.DATE },
      started_at: { type: Sequelize.DATE },
      closed_at: { type: Sequelize.DATE },
      description: { type: Sequelize.TEXT },
      technician_signature: { type: Sequelize.STRING(255) },
      owner_signature: { type: Sequelize.STRING(255) },
      total_cost: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('maintenance_orders', {
      fields: ['equipment_id'],
      type: 'foreign key',
      references: { table: 'equipment', field: 'id' },
      onDelete: 'restrict', onUpdate: 'cascade'
    });
    await q.addConstraint('maintenance_orders', {
      fields: ['state_id'],
      type: 'foreign key',
      references: { table: 'maintenance_states', field: 'id' },
      onDelete: 'restrict', onUpdate: 'cascade'
    });
    await q.addIndex('maintenance_orders', ['equipment_id']);
    await q.addIndex('maintenance_orders', ['state_id']);
    await q.addIndex('maintenance_orders', ['type', 'priority']);
    await q.addIndex('maintenance_orders', ['scheduled_for']);
  },
  async down(q) {
    await q.dropTable('maintenance_orders');
    // limpiar enums en MySQL si fuera necesario (normalmente Sequelize lo maneja)
  }
};

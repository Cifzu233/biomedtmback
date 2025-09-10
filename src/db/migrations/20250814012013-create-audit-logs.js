'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('audit_logs', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      user_id: { type: Sequelize.BIGINT.UNSIGNED },
      action: { type: Sequelize.STRING(80), allowNull: false },  // p.ej. 'ORDER_CREATE', 'ORDER_CLOSE'
      entity: { type: Sequelize.STRING(80), allowNull: false },  // 'maintenance_order', 'inventory_item', etc.
      entity_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      before_json: { type: Sequelize.TEXT },  // JSON string
      after_json: { type: Sequelize.TEXT },   // JSON string
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('audit_logs', {
      fields: ['user_id'],
      type: 'foreign key',
      references: { table: 'users', field: 'id' },
      onDelete: 'set null', onUpdate: 'cascade'
    });
    await q.addIndex('audit_logs', ['entity','entity_id']);
    await q.addIndex('audit_logs', ['action']);
  },
  async down(q) { await q.dropTable('audit_logs'); }
};

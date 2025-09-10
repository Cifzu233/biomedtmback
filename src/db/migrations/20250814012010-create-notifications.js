'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('notifications', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      user_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      type: { type: Sequelize.STRING(60), allowNull: false },     // p.ej. 'order_due', 'low_stock'
      payload_json: { type: Sequelize.TEXT },                     // JSON string
      read: { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('notifications', {
      fields: ['user_id'],
      type: 'foreign key',
      references: { table: 'users', field: 'id' },
      onDelete: 'cascade', onUpdate: 'cascade'
    });
    await q.addIndex('notifications', ['user_id','read']);
  },
  async down(q) { await q.dropTable('notifications'); }
};

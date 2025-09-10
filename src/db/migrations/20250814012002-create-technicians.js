'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('technicians', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      user_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false }, // referencia a users
      phone: { type: Sequelize.STRING(30) },
      certifications: { type: Sequelize.TEXT }, // JSON/Texto libre de certs
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('technicians', {
      fields: ['user_id'],
      type: 'foreign key',
      references: { table: 'users', field: 'id' },
      onDelete: 'cascade', onUpdate: 'cascade'
    });
    await q.addIndex('technicians', ['user_id'], { name: 'idx_technicians_user' });
  },
  async down(q) { await q.dropTable('technicians'); }
};

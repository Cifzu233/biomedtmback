'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('user_roles', {
      user_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      role_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false }
    });
    await q.addConstraint('user_roles', { fields: ['user_id'], type: 'foreign key', references: { table: 'users', field: 'id' }, onDelete: 'cascade' });
    await q.addConstraint('user_roles', { fields: ['role_id'], type: 'foreign key', references: { table: 'roles', field: 'id' }, onDelete: 'cascade' });
    await q.addConstraint('user_roles', { fields: ['user_id','role_id'], type: 'unique', name: 'uniq_user_role' });
  },
  async down(q) { await q.dropTable('user_roles'); }
};

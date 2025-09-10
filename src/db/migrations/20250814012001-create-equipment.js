'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('equipment', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      code: { type: Sequelize.STRING(50), unique: true },        // código interno
      name: { type: Sequelize.STRING(120), allowNull: false },   // nombre del equipo
      brand: { type: Sequelize.STRING(80) },
      model: { type: Sequelize.STRING(80) },
      serial_number: { type: Sequelize.STRING(120) },
      department_id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false },
      critical: { type: Sequelize.BOOLEAN, defaultValue: false },
      operational_state: { type: Sequelize.STRING(40), defaultValue: 'operativo' },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await q.addConstraint('equipment', {
      fields: ['department_id'],
      type: 'foreign key',
      references: { table: 'departments', field: 'id' },
      onDelete: 'restrict', onUpdate: 'cascade'
    });
    await q.addIndex('equipment', ['department_id']);
  },
  async down(q) { await q.dropTable('equipment'); }
};

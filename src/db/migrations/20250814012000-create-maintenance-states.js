'use strict';
module.exports = {
  async up(q, Sequelize) {
    await q.createTable('maintenance_states', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(60), allowNull: false, unique: true }, // p.ej. pendiente, en_proceso, finalizado
      is_final: { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(q) { await q.dropTable('maintenance_states'); }
};

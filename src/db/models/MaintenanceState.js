const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class MaintenanceState extends Model {}
  MaintenanceState.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(60), allowNull: false, unique: true },
    is_final: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, { sequelize, tableName: 'maintenance_states', underscored: true, timestamps: true });
  return MaintenanceState;
};

const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Equipment extends Model {}
  Equipment.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    code: { type: DataTypes.STRING(50), unique: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    brand: { type: DataTypes.STRING(80) },
    model: { type: DataTypes.STRING(80) },
    serial_number: { type: DataTypes.STRING(120) },
    department_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    critical: { type: DataTypes.BOOLEAN, defaultValue: false },
    operational_state: { type: DataTypes.STRING(40), defaultValue: 'operativo' }
  }, { sequelize, tableName: 'equipment', underscored: true, timestamps: true });
  return Equipment;
};

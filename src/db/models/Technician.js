const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Technician extends Model {}
  Technician.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    phone: { type: DataTypes.STRING(30) },
    certifications: { type: DataTypes.TEXT }
  }, { sequelize, tableName: 'technicians', underscored: true, timestamps: true });
  return Technician;
};

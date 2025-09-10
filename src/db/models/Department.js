const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Department extends Model {}
  Department.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false, unique: true }
  }, { sequelize, tableName: 'departments', underscored: true, timestamps: true });
  return Department;
};

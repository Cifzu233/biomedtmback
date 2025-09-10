const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Role extends Model {}
  Role.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(50), allowNull: false, unique: true }
  }, { sequelize, tableName: 'roles', timestamps: false });
  return Role;
};

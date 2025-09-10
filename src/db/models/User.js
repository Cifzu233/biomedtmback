const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class User extends Model {}
  User.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(180), allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING(200), allowNull: false },
    active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { sequelize, tableName: 'users', underscored: true, timestamps: true });
  return User;
};

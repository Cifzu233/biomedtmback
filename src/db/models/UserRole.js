const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class UserRole extends Model {}
  UserRole.init({
    user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    role_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }
  }, { sequelize, tableName: 'user_roles', timestamps: false });
  return UserRole;
};

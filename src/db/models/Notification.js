const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Notification extends Model {}
  Notification.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    type: { type: DataTypes.STRING(60), allowNull: false },
    payload_json: { type: DataTypes.TEXT },
    read: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, { sequelize, tableName: 'notifications', underscored: true, timestamps: true });
  return Notification;
};

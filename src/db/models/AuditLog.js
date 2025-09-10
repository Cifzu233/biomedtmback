const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class AuditLog extends Model {}
  AuditLog.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.BIGINT.UNSIGNED },
    action: { type: DataTypes.STRING(80), allowNull: false },
    entity: { type: DataTypes.STRING(80), allowNull: false },
    entity_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    before_json: { type: DataTypes.TEXT },
    after_json: { type: DataTypes.TEXT }
  }, { sequelize, tableName: 'audit_logs', underscored: true, timestamps: true });
  return AuditLog;
};

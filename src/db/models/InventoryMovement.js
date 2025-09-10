const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class InventoryMovement extends Model {}
  InventoryMovement.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    item_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    kind: { type: DataTypes.ENUM('in','out','lock','unlock'), allowNull: false },
    qty: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    reason: { type: DataTypes.STRING(120) },
    ref_type: { type: DataTypes.STRING(60) },
    ref_id: { type: DataTypes.BIGINT.UNSIGNED }
  }, { sequelize, tableName: 'inventory_movements', underscored: true, timestamps: true });
  return InventoryMovement;
};

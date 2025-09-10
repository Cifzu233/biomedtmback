const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class InventoryItem extends Model {}
  InventoryItem.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    sku: { type: DataTypes.STRING(60), unique: true },
    name: { type: DataTypes.STRING(255), allowNull: false },
    unit: { type: DataTypes.STRING(20), defaultValue: 'unid' },
    stock: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    min_stock: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    avg_cost: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    supplier: { type: DataTypes.STRING(160) },
    category: { type: DataTypes.STRING(120) }
  }, { sequelize, tableName: 'inventory_items', underscored: true, timestamps: true });
  return InventoryItem;
};

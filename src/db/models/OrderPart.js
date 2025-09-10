const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class OrderPart extends Model {}
  OrderPart.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    maintenance_order_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    item_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    qty_requested: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    qty_used: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 }
  }, { sequelize, tableName: 'order_parts', underscored: true, timestamps: true });
  return OrderPart;
};

const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class MaintenanceOrder extends Model {}
  MaintenanceOrder.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    equipment_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    type: { type: DataTypes.ENUM('correctivo','preventivo','predictivo'), allowNull: false },
    priority: { type: DataTypes.ENUM('baja','media','alta','critica'), defaultValue: 'media' },
    state_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    hospital_name: { type: DataTypes.STRING(160) },
    order_number: { type: DataTypes.STRING(60) },
    scheduled_for: { type: DataTypes.DATE },
    started_at: { type: DataTypes.DATE },
    closed_at: { type: DataTypes.DATE },
    description: { type: DataTypes.TEXT },
    technician_signature: { type: DataTypes.STRING(255) },
    owner_signature: { type: DataTypes.STRING(255) },
    total_cost: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    customer_id: { type: DataTypes.BIGINT.UNSIGNED }
  }, { sequelize, tableName: 'maintenance_orders', underscored: true, timestamps: true });
  return MaintenanceOrder;
};

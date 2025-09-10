const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class MaintenanceOrderTechnician extends Model {}
  MaintenanceOrderTechnician.init({
    maintenance_order_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    technician_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }
  }, { sequelize, tableName: 'maintenance_order_technicians', timestamps: false });
  return MaintenanceOrderTechnician;
};

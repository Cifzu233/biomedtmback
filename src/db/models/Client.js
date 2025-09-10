const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class Client extends Model {}
  Client.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    nit: { type: DataTypes.STRING(40) },
    name: { type: DataTypes.STRING(160), allowNull: false },
    address: { type: DataTypes.STRING(255) },
    phone: { type: DataTypes.STRING(60) },
    email: { type: DataTypes.STRING(160) }
  }, { sequelize, tableName: 'clients', underscored: true, timestamps: true });
  return Client;
};

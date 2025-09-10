const { DataTypes, Model } = require('sequelize');
module.exports = (sequelize) => {
  class File extends Model {}
  File.init({
    id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    ref_type: { type: DataTypes.STRING(60), allowNull: false },
    ref_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    url: { type: DataTypes.STRING(255), allowNull: false },
    name: { type: DataTypes.STRING(160) },
    mime_type: { type: DataTypes.STRING(120) }
  }, { sequelize, tableName: 'files', underscored: true, timestamps: true });
  return File;
};

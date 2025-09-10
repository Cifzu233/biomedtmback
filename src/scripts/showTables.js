// src/scripts/showTables.js
require('dotenv').config();
const { sequelize } = require('../db');
const { QueryTypes } = require('sequelize');

(async () => {
  try {
    const [db] = await sequelize.query('SELECT DATABASE() AS db', { type: QueryTypes.SELECT });
    const tables = await sequelize.query(
      'SHOW FULL TABLES FROM `' + db.db + '`',
      { type: QueryTypes.SELECT }
    );
    const meta = await sequelize.query('SELECT * FROM SequelizeMeta ORDER BY name', { type: QueryTypes.SELECT }).catch(() => []);
    console.log('DB:', db.db);
    console.table(tables);
    console.log('--- SequelizeMeta ---');
    console.table(meta);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();

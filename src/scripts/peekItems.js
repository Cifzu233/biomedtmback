require('dotenv').config();
const { sequelize } = require('../db');
(async () => {
  const [rows] = await sequelize.query('SELECT id, sku, name, stock FROM inventory_items ORDER BY id DESC LIMIT 10');
  console.table(rows);
  process.exit(0);
})();

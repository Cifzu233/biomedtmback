require('dotenv').config();
const { sequelize } = require('../db');
const { QueryTypes } = require('sequelize');

(async () => {
  try {
    const [[db]] = await sequelize.query('SELECT DATABASE() AS db');
    const [c1] = await sequelize.query('SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = "inventory_items"');
    const [c2] = await sequelize.query('SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = "inventory_movements"');
    const items = await sequelize.query('SELECT id, sku, name, stock FROM inventory_items ORDER BY id DESC LIMIT 20', { type: QueryTypes.SELECT });

    console.log('DB actual:', db.db);
    console.log('Tiene tabla inventory_items?:', c1.n > 0);
    console.log('Tiene tabla inventory_movements?:', c2.n > 0);
    console.log('Primeros items:', items);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();

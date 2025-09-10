require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./db');

const port = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connection OK');
    app.listen(port, () => console.log(`API running on :${port}`));
  } catch (err) {
    console.error('DB connection FAIL', err);
    process.exit(1);
  }
})();

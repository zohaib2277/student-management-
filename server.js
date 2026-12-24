require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

(async () => {
  try {
    await sequelize.authenticate();
    if (process.env.DB_SYNC === 'true') await sequelize.sync(); // development only
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Running at http://localhost:${port}`));
  } catch (err) {
    console.error('Could not start:', err.message);
    process.exit(1);
  }
})();

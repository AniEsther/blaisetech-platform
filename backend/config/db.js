// config/db.js
// Connects our app to the MySQL database using Sequelize.
// Sequelize lets us work with the database using JavaScript objects
// instead of writing raw SQL for every single query.

const { Sequelize } = require('sequelize');
require('dotenv').config();

// MySQL 8 uses "caching_sha2_password". Over a plain connection to your OWN
// computer (localhost) it is safe to let the driver fetch the key. For remote
// databases (Railway) we do not enable this unless DB_ALLOW_PUBLIC_KEY=true.
const isLocal = ['localhost', '127.0.0.1', '::1', undefined, ''].includes(process.env.DB_HOST);
const isPrivate = /\.railway\.internal$/.test(process.env.DB_HOST || '');
const allowKey = isLocal || isPrivate || process.env.DB_ALLOW_PUBLIC_KEY === 'true';

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions: allowKey ? { allowPublicKeyRetrieval: true } : {},
    logging: false, // set to console.log to see every SQL query Sequelize runs
  }
);

module.exports = sequelize;
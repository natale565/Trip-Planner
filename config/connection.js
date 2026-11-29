const { Sequelize } = require('sequelize');
const pg = require('pg');
require('dotenv').config();

// Hosted Postgres providers (Neon, Supabase, Render, etc.) give you one connection string.
// DATABASE_URL is what Vercel's Postgres integrations set; DB_URL is kept for backwards compatibility.
const connectionString = process.env.DATABASE_URL || process.env.DB_URL;

// Explicitly passing the pg module makes sure Vercel's bundler includes it.
const baseOptions = {
  dialect: 'postgres',
  dialectModule: pg,
  logging: false,
  dialectOptions: {
    decimalNumbers: true,
  },
};

let sequelize;

if (connectionString) {
  sequelize = new Sequelize(connectionString, {
    ...baseOptions,
    dialectOptions: {
      ...baseOptions.dialectOptions,
      ssl: { require: true, rejectUnauthorized: false },
    },
    // Serverless functions can spin up many instances, so keep each pool small.
    pool: { max: 3, min: 0, idle: 10000, acquire: 30000 },
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      ...baseOptions,
      host: 'localhost',
    }
  );
}

module.exports = sequelize;

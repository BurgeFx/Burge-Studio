import pgPromise from 'pg-promise';

const pgp = pgPromise();

const db = pgp({
  host: String(process.env.DB_HOST),
  port: parseInt(process.env.DB_PORT, 10),
  database: String(process.env.DB_NAME),
  user: String(process.env.DB_USER),
  password: String(process.env.DB_PASSWORD),
});

export default db;
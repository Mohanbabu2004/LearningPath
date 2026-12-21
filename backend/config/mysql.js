const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'learningpath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;
let dbReady = false;

async function initMySQL() {
  try {
    const schemaPath = path.join(__dirname, '..', '..', 'database', 'mysql_schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');

    const conn = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password,
      multipleStatements: true,
      connectTimeout: 4000
    });

    try {
      await conn.query(sql);
    } finally {
      await conn.end();
    }

    pool = mysql.createPool(dbConfig);
    await pool.query('SELECT 1');
    dbReady = true;
    console.log('[LearningPath DB] MySQL connected & schema verified (' + dbConfig.database + ').');
    return true;
  } catch (err) {
    dbReady = false;
    console.warn('[LearningPath DB] MySQL unavailable (' + err.message + '). Running with in-memory fallback.');
    return false;
  }
}

function getPool() {
  return dbReady ? pool : null;
}

function isDbReady() {
  return dbReady;
}

module.exports = { initMySQL, getPool, isDbReady };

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
  queueLimit: 0,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
};

let pool = null;
let dbReady = false;

async function initMySQL() {
  try {
    const schemaPath = path.join(__dirname, '..', '..', 'database', 'mysql_schema.sql');
    const safeDbName = String(dbConfig.database || 'learningpath').replace(/[^a-zA-Z0-9_]/g, '') || 'learningpath';
    let sql = fs.readFileSync(schemaPath, 'utf8')
      .replace(/CREATE DATABASE IF NOT EXISTS\s+learningpath/i, `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\``)
      .replace(/USE\s+learningpath;/i, `USE \`${safeDbName}\`;`);

    try {
      const conn = await mysql.createConnection({
        host: dbConfig.host,
        port: dbConfig.port,
        user: dbConfig.user,
        password: dbConfig.password,
        ssl: dbConfig.ssl,
        multipleStatements: true,
        connectTimeout: 5000
      });
      try {
        await conn.query(sql);
      } finally {
        await conn.end();
      }
    } catch (createErr) {
      // Managed cloud DBs often pre-create DB_NAME and disallow CREATE DATABASE; apply table DDL directly
      const tableOnlySql = sql
        .replace(/CREATE DATABASE IF NOT EXISTS[\s\S]*?;\s*/i, '')
        .replace(/USE\s+`?[^`;]+`?;\s*/i, '');
      const conn = await mysql.createConnection({
        host: dbConfig.host,
        port: dbConfig.port,
        user: dbConfig.user,
        password: dbConfig.password,
        database: safeDbName,
        ssl: dbConfig.ssl,
        multipleStatements: true,
        connectTimeout: 5000
      });
      try {
        await conn.query(tableOnlySql);
      } finally {
        await conn.end();
      }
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

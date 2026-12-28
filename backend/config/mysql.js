const fs = require('fs');
const net = require('net');
const path = require('path');
const { spawn } = require('child_process');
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

function isPortOpen(host, port, timeoutMs = 800) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
    socket.connect(port, host);
  });
}

async function ensureLocalXamppMySQL() {
  if (process.platform !== 'win32') return false;
  const host = String(dbConfig.host || '').toLowerCase();
  if (host !== '127.0.0.1' && host !== 'localhost') return false;

  if (await isPortOpen(dbConfig.host, dbConfig.port)) {
    return true;
  }

  const mysqldPath = 'C:\\xampp\\mysql\\bin\\mysqld.exe';
  const myIniPath = 'C:\\xampp\\mysql\\bin\\my.ini';
  if (!fs.existsSync(mysqldPath)) return false;

  try {
    const args = fs.existsSync(myIniPath) ? [`--defaults-file=${myIniPath}`, '--standalone'] : ['--standalone'];
    const child = spawn(mysqldPath, args, {
      detached: true,
      stdio: 'ignore',
      windowsHide: true
    });
    child.unref();

    for (let i = 0; i < 16; i++) {
      await new Promise((r) => setTimeout(r, 500));
      if (await isPortOpen(dbConfig.host, dbConfig.port)) {
        console.log('[LearningPath DB] Auto-started local XAMPP MySQL on port ' + dbConfig.port + '.');
        return true;
      }
    }
  } catch (err) {
    console.warn('[LearningPath DB] Auto-start local MySQL skipped:', err.message);
  }
  return false;
}

async function initMySQL() {
  try {
    await ensureLocalXamppMySQL();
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
    console.warn('[LearningPath DB] MySQL unavailable (' + err.message + '). Running with persistent file database (database/learningpath_data.json).');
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

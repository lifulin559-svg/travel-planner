const mysql = require('mysql2/promise');
require('dotenv').config();

if (!process.env.DB_PASSWORD) {
  console.error('[db] 缺少 DB_PASSWORD 环境变量，请在 server/.env 中配置数据库密码');
  process.exit(1);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'travel_planner',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4_unicode_ci',
  // DATE/DATETIME 以字符串返回，避免时区导致的纯日期偏移（如 2026-11-28 -> 2026-11-27）
  dateStrings: true
});

module.exports = pool;

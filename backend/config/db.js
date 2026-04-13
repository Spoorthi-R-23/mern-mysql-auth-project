const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root123',
  database: process.env.DB_NAME || 'mern_auth_db',
  connectionLimit: 10,
  enableKeepAlive: true,
});

// Test connection
pool.getConnection()
  .then((connection) => {
    console.log('✅ MySQL Connected Successfully');
    connection.release();
  })
  .catch((err) => {
    console.error('❌ MySQL Connection Error:', err);
    process.exit(1);
  });

module.exports = pool;

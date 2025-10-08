import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  socketPath: process.env.DB_SOCKET, // MySQL socket for MAMP
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Remove socketPath if it's not provided (for non-MAMP environments)
if (!process.env.DB_SOCKET) {
  delete (dbConfig as any).socketPath;
}

const pool = mysql.createPool(dbConfig);

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Connected to MySQL database:', process.env.DB_DATABASE);
    connection.release();
  })
  .catch(error => {
    console.error('❌ Database connection failed:', error.message);
  });

export default pool;
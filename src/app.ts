import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Basic middleware
app.use(cors());
app.use(express.json());

// Simple health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Test database connection
app.get('/api/test-db', async (req, res) => {
  try {
    const pool = await import('./config/database').then(mod => mod.default);
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute('SELECT DATABASE() as db');
    connection.release();
    
    res.json({ 
      database: 'Connected successfully',
      db_name: (rows as any)[0].db
    });
  } catch (error: any) {
    res.status(500).json({ 
      error: 'Database connection failed',
      message: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📊 DB test: http://localhost:${PORT}/api/test-db`);
});

export default app;
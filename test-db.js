import pool from './src/config/db.js';

try {
  const [rows] = await pool.query('SELECT * FROM colors');
  console.log(rows);
} catch (error) {
  console.error('Database connection failed:', error.message);
} finally {
  await pool.end(); // fecha as conexões para o script terminar
}
import express from 'express';
import dotenv from 'dotenv';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

pool.getConnection()
  .then(() => {
    console.log('Database connected successfully')})
  .catch((error) => {
    console.error('Error connecting to the database:', error);
  });


const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
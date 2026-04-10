import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

// Load env variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();


//  Middleware
app.use(express.json());   // parse JSON
app.use(cors());           // allow frontend requests
app.use(helmet());         // security headers
app.use(morgan('dev'));    // logging


//  Test Route
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});


//  Routes (Auth)
import authRoutes from './src/routes/authRoutes.js';
app.use('/api/auth', authRoutes);


//  404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});


//  Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Server Error',
    error: err.message
  });
});


//  Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
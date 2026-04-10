import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

// Routes
import authRoutes from './routes/authRoutes.js';

const app = express();


//  GLOBAL MIDDLEWARES

app.use(express.json());      // parse JSON body
app.use(cors());             // allow cross-origin requests
app.use(helmet());           // secure HTTP headers
app.use(morgan('dev'));      // logging


// TEST ROUTE
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});


// ROUTES
app.use('/api/auth', authRoutes);


// 404 HANDLER (no route matched)
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});


// ⚠️ GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Server Error',
    error: err.message
  });
});

export default app;
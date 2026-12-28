import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import router from './routes/expense.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Allow requests from the frontend dev server (e.g. Vite on localhost:5173)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Expense API routes
app.use('/api/v1/expense', router);

// Simple health-check route
app.get('/', (req, res) => {
  res.send('Expense Tracker API is running');
});

// Connect to MongoDB and start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from '../config/db.js';

// Import routes
import authRoutes from '../routes/auth.routes.js';
import fileRoutes from '../routes/file.routes.js';
import aiRoutes from '../routes/ai.routes.js';

// Load env vars
dotenv.config();
// console.log("--- KEY CHECK ---", process.env.GEMINI_API_KEY);


// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To accept JSON data in the body
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/ai', aiRoutes);

// --- Base Route ---
app.get('/', (req, res) => {
  res.send('StudyGeni API is running...');
});

// --- Error Handling Middleware (Basic) ---
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Test route is working');
});
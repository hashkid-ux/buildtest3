require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');
const corsMiddleware = require('./middleware/cors');
const rateLimitMiddleware = require('./middleware/rateLimit');

const app = express();
const prisma = new PrismaClient();

// Security Middleware
app.use(helmet());
app.use(corsMiddleware);
app.use(rateLimitMiddleware);

// Body Parser Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const healthRoutes = require('./routes/health');
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const productsRoutes = require('./routes/products');
const paymentsRoutes = require('./routes/payments');
const arRoutes = require('./routes/ar');

app.use('/health', healthRoutes);
app.use('/auth', authRoutes);
app.use('/users', authMiddleware, usersRoutes);
app.use('/products', productsRoutes);
app.use('/payments', authMiddleware, paymentsRoutes);
app.use('/ar', arRoutes);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global Error Handler
app.use(errorHandler);

// Database Connection
const connectDatabase = async () => {
  try {
    await prisma.$connect();
    console.log('Database connected');
  } catch (error) {
    console.error('Database connection failed', error);
    process.exit(1);
  }
};

// Graceful Shutdown
const shutdown = async () => {
  await prisma.$disconnect();
  console.log('Database disconnected');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Start Server
const PORT = process.env.PORT || 3000;
const startServer = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
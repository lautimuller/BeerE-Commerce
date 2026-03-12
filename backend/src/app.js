import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import productsRouter from './routes/products.route.js';
import stockPriceRouter from './routes/stockPrice.route.js';
import errorHandler from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Points to backend/public/products
const STATIC_PATH = path.join(__dirname, '..', 'public', 'products');

const app = express();

app.use(cors());
app.use(express.json());

// Serve product images
app.use('/products', express.static(STATIC_PATH));

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/stock-price', stockPriceRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route "${req.originalUrl}" not found` });
});

// Global error handler
app.use(errorHandler);

export default app;
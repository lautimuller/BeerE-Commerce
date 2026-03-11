import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.route.js";
import stockPriceRouter from "./routes/stockPrice.route.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/products", productsRouter);
app.use("/api/stock-price", stockPriceRouter);

// 404 handler — must be after all routes
app.use((req, res) => {
  res.status(404).json({ error: `Route "${req.originalUrl}" not found` });
});

// Global error handler — must be last
app.use(errorHandler);

export default app;
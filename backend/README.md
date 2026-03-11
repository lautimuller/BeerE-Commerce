# Beer E-Commerce — Backend

REST API built with **Node.js** and **Express** that serves product and stock/price data for the Beer E-Commerce application.

---

## Tech Stack

- **Node.js** (latest LTS)
- **Express** — HTTP server and routing
- **CORS** — Cross-origin resource sharing
- **Nodemon** — Development auto-reload

---

## Project Structure

```
backend/
├── src/
│   ├── data/
│   │   ├── products.js          # Product catalog (do not modify)
│   │   └── stock-price.js       # Stock and price data (do not modify)
│   ├── routes/
│   │   ├── products.route.js    # Product route definitions
│   │   └── stockPrice.route.js  # Stock/price route definitions
│   ├── controllers/
│   │   ├── products.controller.js    # Handles product HTTP requests
│   │   └── stockPrice.controller.js  # Handles stock/price HTTP requests
│   ├── services/
│   │   ├── products.service.js       # Product business logic
│   │   └── stockPrice.service.js     # Stock/price business logic
│   ├── middleware/
│   │   └── errorHandler.js      # Global error handler
│   └── app.js                   # Express app setup
├── server.js                    # Server entry point
├── package.json
└── README.md
```

---

## Prerequisites

- **Node.js** v20 or higher
- **npm** v9 or higher

Check your versions:

```bash
node --version
npm --version
```

---

## Installation

**1. Navigate to the backend folder:**

```bash
cd backend
```

**2. Install dependencies:**

```bash
npm install
```

---

## Running the Server

### Development mode (with auto-reload):

```bash
npm run dev
```

### Production mode:

```bash
npm start
```

The server will start at:

```
http://localhost:3001
```

---

## API Endpoints

### Get all products

```
GET /api/products
```

**Response:**

```json
{
  "data": [
    {
      "id": 127,
      "brand": "Modelo Especial",
      "image": "/products/modelo-especial.jpeg",
      "style": "Lager",
      "substyle": "Light Lager",
      "abv": "4.4%",
      "origin": "Import",
      "information": "...",
      "skus": [
        { "code": "10167", "name": "12 - 24oz Cans" },
        { "code": "10166", "name": "18 - 12oz Cans" },
        { "code": "10170", "name": "Half Barrel" }
      ]
    }
  ]
}
```

---

### Get stock and price by SKU

```
GET /api/stock-price/:sku
```

**Example:**

```
GET /api/stock-price/10041
```

**Response:**

```json
{
  "data": {
    "sku": "10041",
    "stock": 8,
    "price": 2660,
    "priceInDollars": "26.60"
  }
}
```

> ⚠️ Prices in `price` are in **cents**. Use `priceInDollars` for display.

---

### Error responses

| Status | Meaning                  |
|--------|--------------------------|
| 404    | SKU or route not found   |
| 500    | Internal server error    |

**Example 404 response:**

```json
{
  "error": "SKU \"99999\" not found"
}
```

---

## Environment Variables

| Variable | Default | Description        |
|----------|---------|--------------------|
| `PORT`   | `3001`  | Port to run server |

To use a custom port:

```bash
PORT=4000 npm run dev
```

---

## Testing the API manually

You can test all endpoints quickly with `curl`:

```bash
# All products
curl http://localhost:3001/api/products

# Stock and price for SKU 10041
curl http://localhost:3001/api/stock-price/10041

# Non-existent SKU (expects 404)
curl http://localhost:3001/api/stock-price/99999
```
# Beer E-Commerce Challenge

A full-stack beer e-commerce web application built with React and Node.js, featuring a Product Listing Page (PLP) and a Product Detail Page (PDP) with real-time stock and price updates.

---

![ScreenRecording2026-03-12at12 29 39-ezgif com-video-to-gif-converter](https://github.com/user-attachments/assets/2e7155f0-f408-4b9a-9e4e-891cea8d0436)


---

## Repository Structure

```
beer-ecommerce/
├── backend/    # Node.js + Express REST API
├── frontend/   # React SPA (Vite + TanStack Query + SASS)
└── README.md
```

Each project is fully independent with its own `package.json`, dependencies, and README.

---

## Quick Start

You will need **two terminals** running simultaneously.

### Terminal 1 — Backend

```bash
cd backend
npm install
npm run dev
```

API running at `http://localhost:3001`

### Terminal 2 — Frontend

```bash
cd frontend
npm install
npm run dev
```

App running at `http://localhost:5173`

> ⚠️ The backend must be running before the frontend. The frontend proxies all `/api` and `/products` requests to `http://localhost:3001`.

---

## Pages

| URL | Description |
|---|---|
| `/products` | Product Listing Page — grid of all available beers |
| `/product/:id-:brand-slug` | Product Detail Page — e.g. `/product/127-modelo-especial` |

---

## API Endpoints

| Method | URL | Description |
|---|---|---|
| `GET` | `/api/products` | Returns all products with details and minimum price |
| `GET` | `/api/stock-price/:sku` | Returns stock and price for a given SKU |

---

## Tech Stack

### Backend
- Node.js (v20+)
- Express
- ES Modules (`"type": "module"`)

### Frontend
- React 18
- Vite
- React Router v6
- TanStack Query v5 (polling, caching)
- Axios
- SASS (CSS Modules)

---

## Key Features

- 📦 Product grid with minimum price per product
- 🔄 Stock and price auto-refresh every 5 seconds on PDP
- 🛒 Cart with quantity controls and stock validation
- 📐 Mobile-first responsive design following Figma specifications
- 🗂️ Navigation drawer and cart drawer
- 🏗️ Layered architecture: routes → controllers → services on the backend, and api → hooks → components on the frontend

---

## Prerequisites

- **Node.js** v20 or higher
- **npm** v9 or higher

```bash
node --version
npm --version
```

---

## Detailed Documentation

For full setup instructions, architecture details, and configuration options refer to the README inside each project:

- [`backend/README.md`](./backend/README.md)
- [`frontend/README.md`](./frontend/README.md)

# Beer E-Commerce — Frontend

React SPA (Single Page Application) for the Beer E-Commerce web app, optimized for mobile devices with a responsive layout for tablet and desktop.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **React 18** | UI library |
| **Vite** | Bundler and dev server |
| **React Router v6** | Client-side routing |
| **TanStack Query v5** | Server state, caching, and polling |
| **Axios** | HTTP client |
| **SASS** | Styling (CSS Modules + SCSS variables) |

---

## Prerequisites

- **Node.js** v20 or higher
- **npm** v9 or higher
- **Backend server running** on `http://localhost:3001`

Check your versions:

```bash
node --version
npm --version
```

---

## Installation

**1. Navigate to the frontend folder:**

```bash
cd frontend
```

**2. Install dependencies:**

```bash
npm install
```

---

## Running the App

### Development mode:

```bash
npm run dev
```

The app will start at:

```
http://localhost:5173
```

> ⚠️ Make sure the backend server is running on port `3001` before starting the frontend. The Vite dev server proxies all `/api` and `/products` requests to the backend automatically.

### Production build:

```bash
npm run build
npm run preview
```

---

## Pages and Routes

| Route | Page | Description |
|---|---|---|
| `/` | PLP | Redirects to product listing |
| `/products` | PLP | Product listing grid |
| `/product/:slug` | PDP | Product detail (e.g. `/product/127-modelo-especial`) |
| `*` | 404 | Not found page |

---

## Key Features

### Product Listing Page (PLP)
- Responsive grid: 2 columns on mobile, 3 on tablet, 4 on desktop
- Each card shows: product name, image, minimum price, rating
- Quick add to cart from the `+` button on each card
- Hamburger menu opens a navigation drawer
- Avatar click also opens the navigation drawer

### Product Detail Page (PDP)
- Dynamic URL format: `/product/{id}-{brand-slug}`
- Size selector updates price and stock in real time
- **Stock and price polling every 5 seconds** via TanStack Query
- "Read more / Read less" description toggle
- Sticky "Add to cart" bar with cart icon badge

### Cart Drawer
- Slide-in panel from the right
- Add, remove, and update item quantities
- Displays total price
- Checkout action via `window.alert` with full order summary
- Accessible from both PLP and PDP

### Navigation Drawer
- Slide-in panel from the left
- Links to Products and Cart
- About and Contact placeholders

---

## Architecture Highlights

### Data fetching layers

```
Component
    ↓
Custom Hook (useProducts / useStockPrice / useProductDetail)
    ↓
API function (fetchProducts / fetchStockPrice)
    ↓
Axios client (interceptors: unwrap response + normalize errors)
    ↓
Backend /api/...
```

Each layer has a single responsibility and can be tested independently.

### Polling implementation

Stock and price data on the PDP refreshes every 5 seconds using TanStack Query's `refetchInterval`. There are no manual `setInterval` calls — React Query handles scheduling, cleanup on unmount, and deduplication automatically.

```javascript
useQuery({
  queryKey: ['stock-price', sku],
  queryFn:  () => fetchStockPrice(sku),
  refetchInterval: 5000,
  refetchIntervalInBackground: true,
});
```

### Cart state

Cart is managed with React's `useReducer` via a `CartContext`, supporting:
- `ADD_ITEM` — adds item or increments quantity if SKU already exists
- `REMOVE_ITEM` — removes item by SKU
- `UPDATE_QTY` — updates quantity (removes if set to 0)
- `CLEAR_CART` — empties the cart

### Path aliases

All imports use path aliases configured in `vite.config.js`:

```javascript
import { Loader } from '@components/common';
import useCart    from '@hooks/useCart.js';
import { formatPrice } from '@utils/formatters.js';
```

---

## Environment Variables

Create a `.env` file in the frontend root to override defaults:

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Backend API base URL |

Example:

```bash
VITE_API_BASE_URL=http://localhost:3001/api
```

> In development, the Vite proxy handles `/api` automatically so this variable is not required.

---

## Responsive Breakpoints

| Breakpoint | Min Width | Layout |
|---|---|---|
| Mobile | — | Full width, Figma design |
| Tablet | 768px | Full width, 3-column grid |
| Desktop | 1024px | Full width, 4-column grid |

---

## Styling Notes

- The **PLP** uses CSS Modules with SCSS and may use any styling approach.
- The **PDP** uses only CSS Modules with SASS — no external CSS libraries (per project requirements).
- All SCSS variables and mixins live in `src/styles/variables.scss` and are available in every component via `@use '@styles/variables' as *`.

---

## Future Improvements

- **Unit tests** with Jest + React Testing Library
  - Test custom hooks (`useCart`, `useProducts`, `useStockPrice`)
  - Test utility functions (`formatters.js`, `slugify.js`)
  - Test `cartReducer` logic in isolation
- **End-to-end tests** with Playwright
  - PLP to PDP navigation flow
  - Size selector updates price and stock
  - Add to cart flow from both PLP and PDP
  - Cart quantity controls and total calculation
- **Authentication** — replace hardcoded user with a real auth flow
- **Pagination or infinite scroll** on the PLP for larger product catalogs
- **Search and filters** on the PLP (by style, ABV, origin, price range)
- **Persist cart** in `localStorage` so it survives page reloads
- **Optimistic updates** on cart actions for better perceived performance
- **Skeleton loaders** instead of spinner for a more polished loading state
- **Toast notifications** instead of `window.alert` for cart feedback
# QuickCart Project Walkthrough (File-by-File)

## Overview
This document explains how each backend and frontend file participates in the QuickCart ecommerce workflow. Use it as a reference when onboarding or when modifying specific features.

## Backend (`/backend`)

### `server.js`
- Bootstraps Express, loads environment variables, connects to MongoDB.
- Registers middleware (`express.json`, `cors`) and mounts route modules (`/customer`, `/admin`, `/products`).
- Starts the server on the configured `PORT` and reports port conflicts.

### `config/db.js`
- Central MongoDB connector using Mongoose.
- Validates `MONGO_URI` and logs connection info or exits with descriptive errors.

### `data/products.js`
- Static product catalog (20 items) returned by `GET /products`.
- Each entry includes `id`, `title`, `price`, and a placeholder thumbnail.

### Models (`/models`)
- `Customer.js`: username, hashed password, address, `orders` reference array.
- `Admin.js`: username + hashed password for admin logins.
- `Order.js`: references customer, embeds `items[{name, price, quantity}]`, stores `totalAmount`, timestamps.

### Middleware (`/middleware`)
- `customerAuth.js`: reads `Authorization` header, verifies JWT, attaches `req.customerId`.
- `adminAuth.js`: same pattern, but also enforces `role === 'admin'` before allowing access.

### Controllers (`/controllers`)
- `customerController.js`
  - `registerCustomer`: validates payload, hashes password, creates customer.
  - `loginCustomer`: verifies credentials, issues JWT.
  - `placeOrder`: calculates totals, creates order, associates with customer.
  - `getCustomerOrders`: fetches customer’s orders sorted by newest.
- `adminController.js`
  - `loginAdmin`: same as customer login but for admins.
  - `getAllOrders`: populates customer references, formats orders for the admin dashboard.

### Routes (`/routes`)
- `customerRoutes.js`: exposes `/register`, `/login`, `/order`, `/orders` with appropriate controller + middleware.
- `adminRoutes.js`: `/login`, `/orders` for administrators.
- `productRoutes.js`: `/products` returning the fallback catalog.

## Frontend (`/src`)

### Entry (`main.jsx`, `App.jsx`)
- `main.jsx` renders `<App />` inside a Vite-powered root.
- `App.jsx` wires React Router paths: `/` & `/customer` → customer experience, `/cart` → standalone cart view, `/admin` → admin dashboard.
- Maintains global cart state and passes handlers (add/remove/update/clear) to pages.

### Shared Components
- `SearchBar.jsx`: controlled input driving product filtering.
- `products/Product.jsx`: fetches product list from `${VITE_API_URL || 'http://localhost:5000'}/products`, falls back to static data, supports sorting and graceful thumbnail fallbacks.

### Customer Experience (`/Page/Customer.jsx`)
- Combines auth forms, product listing, cart view, and order history.
- Persists JWT + username in `localStorage`, calls backend endpoints for register, login, placing orders, and fetching order history.
- Scrolls to cart section and shows inline status messages.

### Cart View (`/Page/Cart.jsx`)
- Reusable component rendering cart items, quantity controls, totals, and customizable action buttons (e.g., “Place Order”).

### Admin Dashboard (`/Page/Admin.jsx`)
- Login form for admins; stores tokens in `localStorage`.
- Fetches `/admin/orders` to display a table of all orders with customer info and ordered items.

### Customer Home (`/Page/Home.jsx`)
- Simple shell with header, search, product list, and button linking to cart or scrolling within the customer page.

## Supporting Assets
- `App.css`: global styling for headers, cards, cart, customer/admin dashboards, and improved table/list aesthetics.
- `public/` assets (if any) can hold logos or manifest files for deployment.

## Workflow Summary
1. **Customer Journey**
   - Register/login → browse products → manage cart → place order → view history.
   - All customer-protected endpoints require a JWT saved after login.
2. **Admin Journey**
   - Login with pre-seeded admin credentials → refresh order list → review items, totals, and customer info.
3. **Products**
   - React app fetches catalog from the backend fallback endpoint to avoid third-party dependency issues.

## Deployment Notes
- Ensure `.env` exists in `/backend` with `MONGO_URI`, `JWT_SECRET`, optional `PORT`.
- If backend port ≠ 5000, update frontend `.env` with `VITE_API_URL=http://localhost:PORT` and restart Vite.
- Use `npm run dev` (frontend) and `npm run dev` (backend) during development; `npm run start` for production builds.

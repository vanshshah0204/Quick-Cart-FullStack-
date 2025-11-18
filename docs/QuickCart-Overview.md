# QuickCart Project Overview

## 1. Introduction
QuickCart is a beginner-friendly ecommerce prototype built with a React frontend and a Node.js/Express backend. It showcases a complete flow for customers to browse products, manage carts, place orders, and review order history, while providing administrators with a secure dashboard to monitor all incoming orders. MongoDB (via Mongoose) is used for persistent storage of customers, admins, and orders.

## 2. Tech Stack Summary
| Layer | Technologies | Purpose |
| --- | --- | --- |
| Frontend | React, Vite, React Router, Context/State Hooks, custom CSS | SPA experience, routing between customer, cart, and admin screens |
| Backend | Node.js, Express.js, Mongoose, bcrypt, JSON Web Tokens, dotenv, cors | REST API for auth, orders, admin data, MongoDB connection |
| Database | MongoDB (local or Atlas) | Persists users, hashed credentials, orders |
| Tooling | Nodemon, npm scripts, Postman/Thunder Client (testing) | Developer productivity |

## 3. Architecture & Data Flow
1. **Client** (React SPA) sends requests via `fetch` to the Express API using the base URL from `VITE_API_URL` (defaults to `http://localhost:5000`).
2. **Server** authenticates customers/admins with JWT middleware, hashes passwords with bcrypt, and interacts with MongoDB via Mongoose models (`Customer`, `Admin`, `Order`).
3. **Database** stores:
   - Customers: username, hashed password, address, order references.
   - Admins: username, hashed password.
   - Orders: customer reference, line items, totals, timestamps.
4. **Data flow examples**:
   - Customer registers → backend hashes password → stores customer document.
   - Customer places order → backend calculates total, stores order, pushes order ID to customer.
   - Admin requests `/admin/orders` → backend populates customer references and returns aggregated view.

## 4. Feature Workflow
### Customer Journey
1. **Registration & Login**
   - Endpoint: `POST /customer/register` and `POST /customer/login`.
   - Passwords hashed with bcrypt; logins return JWT valid for 7 days.
2. **Product Browsing & Cart**
   - Product grid fetched from backend (or fallback data) with sorting and search filtering.
   - Cart state handled client-side with add/remove/update actions.
3. **Checkout / Place Order**
   - Authenticated request `POST /customer/order` sends cart items; server computes `totalAmount` and stores order.
   - Cart clears after success.
4. **Order History**
   - `GET /customer/orders` (JWT protected) returns customer-specific orders sorted by latest.

### Admin Journey
1. **Login**
   - `POST /admin/login` verifies hashed password, issues JWT containing `role: 'admin'`.
2. **View Global Orders**
   - `GET /admin/orders` (adminAuth middleware) returns every order with customer username, address, items, totals, timestamps formatted for the dashboard.

## 5. API Reference
| Method & Path | Description | Auth |
| --- | --- | --- |
| `POST /customer/register` | Create customer with hashed password | Public |
| `POST /customer/login` | Login and receive JWT | Public |
| `POST /customer/order` | Place order with cart items | Customer JWT |
| `GET /customer/orders` | Fetch orders for logged-in customer | Customer JWT |
| `POST /admin/login` | Login as admin | Public |
| `GET /admin/orders` | View all orders + customer info | Admin JWT |
| `GET /products` | Provide product catalog fallback list | Public |

## 6. Setup & Running Locally
1. **Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env   # ensure MONGO_URI + JWT_SECRET (+PORT optional)
   npm run dev
   ```
2. **Frontend**
   ```bash
   npm install
   echo "VITE_API_URL=http://localhost:5000" > .env  # adjust port if backend differs
   npm run dev
   ```
3. **MongoDB**
   - Run local MongoDB (`mongodb://localhost:27017/quickcart`) or supply Atlas URI.
   - Manually insert at least one admin document with bcrypt-hashed password.

## 7. Security & Best Practices
- Passwords never stored in plain text; bcrypt with salt rounds = 10.
- JWT-based middleware enforces role separation (customer vs admin).
- `.env` keeps secrets out of source control; dotenv loads them at runtime.
- CORS enabled so the Vite dev server can access Express endpoints.

## 8. Future Enhancements
- Replace static product list with CRUD endpoints and MongoDB product collection.
- Add payment and shipping status fields to orders.
- Implement admin management UI (create admins, deactivate users).
- Add automated tests (Jest, Supertest) and linting checks.
- Deploy with Docker + CI/CD pipeline.

## 9. Exporting This Document as PDF
This summary is stored at `docs/QuickCart-Overview.md`. To create a PDF:
1. Open the file in VS Code or any Markdown viewer.
2. Use “Print to PDF” or a tool such as `pandoc` (`pandoc QuickCart-Overview.md -o QuickCart-Overview.pdf`).

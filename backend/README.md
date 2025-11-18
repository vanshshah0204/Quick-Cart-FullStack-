# QuickCart Backend

Simple Node.js + Express + MongoDB backend for QuickCart.

## Setup
1. Install dependencies: `npm install`
2. Create a `.env` file:
   ```env
   MONGO_URI=mongodb://localhost:27017/quickcart
   JWT_SECRET=supersecretvalue
   ```
3. Start the server: `npm run dev` (or `npm start` for production)

## API Overview
- `POST /customer/register`
- `POST /customer/login`
- `POST /customer/order`
- `GET /customer/orders`
- `POST /admin/login`
- `GET /admin/orders`
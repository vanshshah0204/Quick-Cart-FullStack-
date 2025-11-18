import React, { useState, useEffect, useRef, useCallback } from "react";
import Home from "./Home";
import Cart from "./Cart";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const emptyRegister = { username: "", password: "", address: "" };
const emptyLogin = { username: "", password: "" };

function CustomerPage({
  searchQuery,
  setSearchQuery,
  cart,
  onAddToCart,
  onRemove,
  onIncrease,
  onDecrease,
  onClearCart,
}) {
  const [registerData, setRegisterData] = useState(emptyRegister);
  const [loginData, setLoginData] = useState(emptyLogin);
  const [token, setToken] = useState(() => localStorage.getItem("customerToken") || "");
  const [customerName, setCustomerName] = useState(
    () => localStorage.getItem("customerUsername") || ""
  );
  const [authMessage, setAuthMessage] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const cartSectionRef = useRef(null);

  const fetchOrders = useCallback(async () => {
    if (!token) return;
    setLoadingOrders(true);
    try {
      const res = await fetch(`${API_BASE}/customer/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Could not load orders");
      }
      setOrders(data.orders || []);
    } catch (error) {
      setOrderMessage(error.message);
    } finally {
      setLoadingOrders(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("customerToken", token);
      localStorage.setItem("customerUsername", customerName);
      fetchOrders();
    } else {
      localStorage.removeItem("customerToken");
      localStorage.removeItem("customerUsername");
      setOrders([]);
    }
  }, [token, customerName, fetchOrders]);

  const handleRegister = async (e) => {
    e.preventDefault();
    const trimmed = {
      username: registerData.username.trim(),
      password: registerData.password.trim(),
      address: registerData.address.trim(),
    };
    if (!trimmed.username || !trimmed.password || !trimmed.address) {
      setAuthMessage("Please fill in username, password, and address.");
      return;
    }
    setAuthMessage("Registering...");
    try {
      const res = await fetch(`${API_BASE}/customer/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }
      setRegisterData(emptyRegister);
      setAuthMessage("Registered! Please login.");
    } catch (error) {
      console.error("Customer registration error:", error);
      setAuthMessage(error.message || "Registration failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const trimmed = {
      username: loginData.username.trim(),
      password: loginData.password.trim(),
    };
    if (!trimmed.username || !trimmed.password) {
      setAuthMessage("Please enter username and password.");
      return;
    }
    setAuthMessage("Logging in...");
    try {
      const res = await fetch(`${API_BASE}/customer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }
      setToken(data.token);
      setCustomerName(data.username || trimmed.username);
      setAuthMessage("Logged in successfully.");
      setLoginData(emptyLogin);
    } catch (error) {
      console.error("Customer login error:", error);
      setAuthMessage(error.message || "Login failed");
    }
  };

  const handleLogout = () => {
    setToken("");
    setCustomerName("");
    setAuthMessage("Logged out.");
  };

  const handlePlaceOrder = async () => {
    if (!token) {
      setOrderMessage("Please login before placing an order.");
      return;
    }
    if (!cart.length) {
      setOrderMessage("Your cart is empty.");
      return;
    }

    setPlacingOrder(true);
    setOrderMessage("Placing order...");
    try {
      const payload = {
        items: cart.map((item) => ({
          name: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
      };

      const res = await fetch(`${API_BASE}/customer/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Could not place order");
      }

      setOrderMessage("Order placed successfully!");
      onClearCart?.();
      fetchOrders();
    } catch (error) {
      setOrderMessage(error.message);
    } finally {
      setPlacingOrder(false);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="customer-page">
      <section className="auth-section">
        <h2>Customer Access</h2>
        <div className="auth-forms">
          <form className="auth-card" onSubmit={handleRegister}>
            <h3>Create Account</h3>
            <input
              type="text"
              placeholder="Username"
              value={registerData.username}
              onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
            />
            <input
              type="text"
              placeholder="Address"
              value={registerData.address}
              onChange={(e) => setRegisterData({ ...registerData, address: e.target.value })}
            />
            <button type="submit">Register</button>
          </form>

          <form className="auth-card" onSubmit={handleLogin}>
            <h3>Login</h3>
            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            />
            <button type="submit">Login</button>
            {token && (
              <button type="button" onClick={handleLogout} className="secondary-btn">
                Logout
              </button>
            )}
          </form>
        </div>
        {authMessage && <p className="status-message">{authMessage}</p>}
        {customerName && <p>Welcome, {customerName}!</p>}
      </section>

      <section className="shop-section">
        <Home
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onAddToCart={onAddToCart}
          showCartLink={false}
          cartCount={cartCount}
          onCartClick={() => cartSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
        />
      </section>

      <section className="cart-section" ref={cartSectionRef}>
        <Cart
          cart={cart}
          onRemove={onRemove}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          showHomeLink={false}
          title="Your Cart"
          extraActions={
            <button onClick={handlePlaceOrder} disabled={placingOrder}>
              {placingOrder ? "Processing..." : "Place Order"}
            </button>
          }
        />
        {orderMessage && <p className="status-message">{orderMessage}</p>}
      </section>

      <section className="orders-section">
        <div className="orders-header">
          <h2>Your Orders</h2>
          {token && (
            <button onClick={fetchOrders} disabled={loadingOrders}>
              {loadingOrders ? "Refreshing..." : "Refresh"}
            </button>
          )}
        </div>
        {!token && <p>Login to view your order history.</p>}
        {token && orders.length === 0 && !loadingOrders && <p>No orders yet.</p>}
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id || order.orderId} className="order-card">
              <p className="order-date">
                {new Date(order.createdAt || order.date).toLocaleString()}
              </p>
              <p>Total: ${order.totalAmount}</p>
              <ul>
                {order.items?.map((item, index) => (
                  <li key={`${order._id || order.orderId}-${index}`}>
                    {item.name} × {item.quantity} — ${item.price}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default CustomerPage;
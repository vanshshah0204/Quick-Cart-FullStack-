import React, { useState, useEffect, useCallback } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AdminPage() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
  const [adminName, setAdminName] = useState(() => localStorage.getItem("adminUsername") || "");
  const [message, setMessage] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Unable to fetch orders");
      }
      setOrders(data.orders || []);
      setMessage(`Loaded ${data.orders?.length || 0} orders.`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("adminToken", token);
      localStorage.setItem("adminUsername", adminName);
      loadOrders();
    } else {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUsername");
      setOrders([]);
    }
  }, [token, adminName, loadOrders]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const trimmed = {
      username: credentials.username.trim(),
      password: credentials.password.trim(),
    };
    if (!trimmed.username || !trimmed.password) {
      setMessage("Please enter admin username and password.");
      return;
    }
    setMessage("Authenticating...");
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }
      setToken(data.token);
      setAdminName(data.username || credentials.username);
      setCredentials({ username: "", password: "" });
      setMessage("Login successful.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleLogout = () => {
    setToken("");
    setAdminName("");
    setMessage("Logged out.");
  };

  return (
    <div className="admin-page">
      <section className="auth-section">
        <h2>Admin Access</h2>
        <form className="auth-card" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button type="submit">Login</button>
          {token && (
            <button type="button" onClick={handleLogout} className="secondary-btn">
              Logout
            </button>
          )}
        </form>
        {message && <p className="status-message">{message}</p>}
        {adminName && <p>Welcome back, {adminName}.</p>}
      </section>

      <section className="orders-section">
        <div className="orders-header">
          <h2>All Customer Orders</h2>
          <button onClick={loadOrders} disabled={loading || !token}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
        {!token && <p>Login to view customer orders.</p>}
        {token && orders.length === 0 && !loading && <p>No orders available yet.</p>}

        <div className="orders-table-wrapper">
          {orders.length > 0 && (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.orderId || order._id}>
                    <td>{order.customer || "Unknown"}</td>
                    <td>{order.address || "-"}</td>
                    <td>
                      <ul>
                        {order.items?.map((item, index) => (
                          <li key={`${order.orderId || order._id}-${index}`}>
                            {item.name} × {item.quantity} (${item.price})
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td>${order.totalAmount}</td>
                    <td>{new Date(order.date || order.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}

export default AdminPage;
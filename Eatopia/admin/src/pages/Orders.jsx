import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/orders");
      setOrders(data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/orders/update/${id}`,
        { status },
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
      );
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update order status");
    }
  };

  return (
    <div className="orders-container">
      <h2>Orders</h2>
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total (₹)</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="no-orders">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length ? (
              orders.map((order, idx) => (
                <tr key={order._id}>
                  <td>{idx + 1}</td>
                  <td>
                    {order.userId?.name ||
                      order.userId?.email ||
                      "Customer"}
                  </td>
                  <td>
                    {order.dishes
                      ?.map((dish) => `${dish.name} × ${dish.quantity}`)
                      .join(", ")}
                  </td>
                  <td>₹{order.totalAmount}</td>
                  <td>{order.orderType}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className={`status ${order.status?.toLowerCase()}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-orders">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

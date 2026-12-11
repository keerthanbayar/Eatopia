import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/Users.css";

const Users = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders")
      .then(({ data }) => setOrders(data))
      .catch((error) => console.error("Failed to fetch user orders", error));
  }, []);

  const rows = orders.flatMap((order) =>
    (order.dishes || []).map((dish, index) => ({
      key: `${order._id}-${index}`,
      orderId: order._id,
      customer: order.userId?.name || order.userId?.email || "Customer",
      quantity: dish.quantity,
      dish: dish.name,
      amount: (dish.price || 0) * (dish.quantity || 0),
    }))
  );

  return (
    <div className="users-container">
      <div className="users-content">
        <h1 className="users-title">User Orders</h1>
        <div className="users-table-wrapper">
          <div className="users-table-scroll">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Quantity</th>
                  <th>Name of Dish</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.key}>
                    <td>{index + 1}</td>
                    <td className="order-id">{row.orderId}</td>
                    <td>{row.customer}</td>
                    <td className="text-center">{row.quantity}</td>
                    <td>{row.dish}</td>
                    <td className="total-amount">₹{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="users-footer">
          <span>Showing {rows.length} ordered items</span>
        </div>
      </div>
    </div>
  );
};

export default Users;
import React, { useEffect, useState } from 'react';

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/orders')
      .then((res) => res.json())
      .then(setOrders)
      .catch((error) => console.error('Failed to load orders', error));
  }, []);

  return (
    <div className="card">
      <h3>Orders List</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Item</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.flatMap((order) =>
            (order.dishes || []).map((dish, index) => (
              <tr key={`${order._id}-${index}`}>
                <td>#{order._id.slice(-6)}</td>
                <td>{dish.name}</td>
                <td>₹{(dish.price || 0) * (dish.quantity || 0)}</td>
                <td>{order.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;

import React, { useEffect, useState } from 'react';

const ItemsAvailable = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/dishes')
      .then((res) => res.json())
      .then(setItems)
      .catch((error) => console.error('Failed to load dishes', error));
  }, []);

  return (
    <div className="card">
      <h3>Available Food Items</h3>
      {items.length ? (
        <ul className="list">
          {items.map((item) => (
            <li key={item._id}>{item.name} — ₹{item.price}</li>
          ))}
        </ul>
      ) : <p>No dishes available.</p>}
    </div>
  );
};

export default ItemsAvailable;

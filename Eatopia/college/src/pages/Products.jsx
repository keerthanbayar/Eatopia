import React from 'react';
// Assuming these components exist for your products page
import ItemsAvailable from '../components/ItemsAvailable';
import OrdersTable from '../components/OrdersTable';
import '../styles/Products.css';

const Products = () => {
  return (
    <div className="products-page"> {/* Renamed for clarity */}
      <div className="products-page-main"> {/* Renamed for clarity */}
        <h2>Products</h2>
        <div className="content-wrapper">
          <ItemsAvailable />
          <OrdersTable />
        </div>
      </div>
    </div>
  );
};

export default Products;
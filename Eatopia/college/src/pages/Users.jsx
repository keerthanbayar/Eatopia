import React from 'react';
import AddChef from '../components/AddChef'; 
import '../styles/Users.css'; 

const Users = () => {
  return (
    <div className="users-page">
      <h2>Users Management</h2>
      <p>This is where you'll manage your users and chefs.</p>
      <div className="users-content">
        <AddChef /> 
      </div>
    </div>
  );
};

export default Users;
import React, { useState } from 'react';
import '../styles/AddChef.css';

const AddChef = () => {
  const [chef, setChef] = useState({ name: '', address: '', speciality: '', experience: '', role: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/chefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chef),
      });
      if (!response.ok) throw new Error('Failed to add chef');
      alert('Chef added successfully');
      setChef({ name: '', address: '', speciality: '', experience: '', role: '' });
    } catch (error) {
      alert(error.message);
    }
  };

  const update = (field) => (event) =>
    setChef((current) => ({ ...current, [field]: event.target.value }));

  return (
    <div className="card add-chef-card"> {/* Added 'add-chef-card' for specific styling */}
      <h3>Add Chef</h3>
      <form className="form" onSubmit={handleSubmit}>
        <input value={chef.name} onChange={update('name')} type="text" placeholder="Name" required />
        <input value={chef.address} onChange={update('address')} type="text" placeholder="Address" />
        <input value={chef.speciality} onChange={update('speciality')} type="text" placeholder="Speciality" />
        <input value={chef.experience} onChange={update('experience')} type="number" placeholder="Experience (years)" />
        <input value={chef.role} onChange={update('role')} type="text" placeholder="Role" />
        <button type="submit">Add Chef</button>
      </form>
    </div>
  );
};

export default AddChef;
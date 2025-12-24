import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './admin.css';

export default function AddProduct() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    image_url: ''
  });

  const token = localStorage.getItem("token");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/secret-admin-98342/add-product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add product");

      toast.success("✅ Product added");
      setForm({ name: '', description: '', price: '', image_url: '' }); // clear form
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-product-form">
      <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
      <input name="image_url" placeholder="Image URL" value={form.image_url} onChange={handleChange} />
      <button type="submit">Add Product</button>
    </form>
  );
}

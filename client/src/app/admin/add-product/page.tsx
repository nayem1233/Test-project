'use client';
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import withAdmin from '@/components/withAdmin';

function AddProductPage() {
  const [product, setProduct] = useState({ title: '', description: '', price: 0, imageUrl: '', stock: 0 });
  const { token } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', product, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Product added!');
    } catch (error) {
      alert('Failed to add product');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded">
      <h1 className="text-2xl mb-4">Add Product</h1>
      <input className="w-full p-2 mb-2 border" placeholder="Title" onChange={e => setProduct({...product, title: e.target.value})} />
      <input className="w-full p-2 mb-2 border" placeholder="Description" onChange={e => setProduct({...product, description: e.target.value})} />
      <input className="w-full p-2 mb-2 border" type="number" placeholder="Price" onChange={e => setProduct({...product, price: Number(e.target.value)})} />
      <input className="w-full p-2 mb-2 border" placeholder="Image URL" onChange={e => setProduct({...product, imageUrl: e.target.value})} />
      <input className="w-full p-2 mb-2 border" type="number" placeholder="Stock" onChange={e => setProduct({...product, stock: Number(e.target.value)})} />
      <button className="w-full bg-green-600 text-white p-2 rounded" type="submit">Add Product</button>
    </form>
  );
}

export default withAdmin(AddProductPage);

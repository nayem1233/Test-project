'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      router.push('/login');
    } catch (error) {
      alert('Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded">
      <h1 className="text-2xl mb-4">Register</h1>
      <input className="w-full p-2 mb-2 border" type="text" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
      <input className="w-full p-2 mb-2 border" type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
      <input className="w-full p-2 mb-2 border" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
      <button className="w-full bg-blue-600 text-white p-2 rounded" type="submit">Register</button>
    </form>
  );
}

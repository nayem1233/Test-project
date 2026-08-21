'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      login(res.data.user, res.data.token);
      router.push('/');
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded">
      <h1 className="text-2xl mb-4">Login</h1>
      <input className="w-full p-2 mb-2 border" type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
      <input className="w-full p-2 mb-2 border" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
      <button className="w-full bg-blue-600 text-white p-2 rounded" type="submit">Login</button>
    </form>
  );
}

'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between items-center">
      <Link href="/" className="font-bold text-xl">E-Shop</Link>
      <div className="space-x-4 flex items-center">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/cart" className="relative">
          Cart
          {totalItems > 0 && (
            <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
              {totalItems}
            </span>
          )}
        </Link>
        {user ? (
          <>
            <Link href="/orders">My Orders</Link>
            {user.role === 'admin' && <Link href="/admin">Admin</Link>}
            <button onClick={logout} className="hover:underline">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
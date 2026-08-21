'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import Button from './Button';
import OrderForm from './OrderForm';
import Link from 'next/link';

interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  imageUrl?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { user, token } = useAuth();
  const router = useRouter();
  const { addToCart } = useCart();
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleOrderClick = () => {
    if (!user || !token) {
      router.push('/login');
      return;
    }
    setShowOrderForm(true);
  };

  return (
    <div className="border p-4 rounded shadow flex flex-col">
      {product.imageUrl && (
        <Link href={'/product/' + product._id}>
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-40 object-cover rounded mb-3"
          />
        </Link>
      )}
      <Link href={'/product/' + product._id} className="font-bold text-xl hover:text-blue-600">
        {product.title}
      </Link>
      <p className="text-gray-600 my-2 flex-grow">{product.description}</p>
      <p className="font-bold my-2">${product.price}</p>
      {added && <p className="text-green-600 mb-2">Added to cart!</p>}
      <div className="flex gap-2">
        <Button onClick={handleAddToCart}>Add to Cart</Button>
        <Button onClick={handleOrderClick}>Order Now</Button>
      </div>
      {showOrderForm && (
        <OrderForm
          productId={product._id}
          price={product.price}
          onClose={() => setShowOrderForm(false)}
        />
      )}
    </div>
  );
}
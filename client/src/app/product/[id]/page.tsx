'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import Button from '@/components/Button';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products/' + id);
        setProduct(res.data);
      } catch (error) {
        console.error('Error fetching product', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) return <p className="text-center p-8">Loading...</p>;

  if (!product) {
    return (
      <div className="text-center p-8">
        <p className="mb-4">Product not found.</p>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to products</Link>
      <div className="flex flex-col md:flex-row gap-8">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full md:w-1/2 h-80 object-cover rounded shadow"
          />
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-gray-600 mb-4">Stock: {product.stock} available</p>
          {added && <p className="text-green-600 mb-2">Added to cart!</p>}
          <div className="flex gap-2">
            <Button onClick={handleAddToCart}>Add to Cart</Button>
            <Link href="/cart" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
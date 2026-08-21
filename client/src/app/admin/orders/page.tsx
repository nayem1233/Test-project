'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import withAdmin from '@/components/withAdmin';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders');
      }
    };
    if (token) fetchOrders();
  }, [token]);

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Manage Orders</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">User</th>
            <th className="border p-2">Total Price</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order: any) => (
            <tr key={order._id}>
              <td className="border p-2">{order.userId?.name}</td>
              <td className="border p-2">${order.totalPrice}</td>
              <td className="border p-2">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default withAdmin(OrdersPage);

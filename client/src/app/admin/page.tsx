'use client';
import Link from 'next/link';
import withAdmin from '@/components/withAdmin';

function AdminDashboard() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/admin/add-product"
          className="block p-6 border rounded shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Add Product</h2>
          <p className="text-gray-600">Create a new product with title, description, price, image, and stock.</p>
        </Link>
        <Link
          href="/admin/orders"
          className="block p-6 border rounded shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Orders</h2>
          <p className="text-gray-600">View and manage all customer orders.</p>
        </Link>
      </div>
    </div>
  );
}

export default withAdmin(AdminDashboard);
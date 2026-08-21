import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">About E-Shop</h1>
      <p className="text-gray-700 mb-4">
        Welcome to E-Shop, your one-stop destination for quality electronics and accessories.
        We offer a curated selection of products ranging from computer peripherals to smart devices,
        all at competitive prices.
      </p>
      <p className="text-gray-700 mb-4">
        Our mission is to provide a simple, fast, and reliable online shopping experience.
        Whether you are upgrading your workspace, building your setup, or looking for the latest gadgets,
        we have something for everyone.
      </p>
      <h2 className="text-2xl font-bold mb-3">Why Shop With Us?</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
        <li>Wide selection of quality products</li>
        <li>Competitive pricing</li>
        <li>Fast and secure checkout</li>
        <li>Order tracking and status updates</li>
        <li>Responsive customer support</li>
      </ul>
      <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Start Shopping
      </Link>
    </div>
  );
}
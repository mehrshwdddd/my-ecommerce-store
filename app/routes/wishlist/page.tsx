'use client';

import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ui/ProductCard';
import Link from 'next/link';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  return (
    <main className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">علاقه‌مندی‌ها</h1>
        {items.length > 0 && (
          <button
            onClick={clearWishlist}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            پاک کردن همه
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">لیست علاقه‌مندی‌های شما خالی است</p>
          <Link
            href="/"
            className="text-blue-500 hover:text-blue-600 transition-colors"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

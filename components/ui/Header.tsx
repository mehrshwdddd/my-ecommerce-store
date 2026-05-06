'use client';

import Link from 'next/link';
import { FiShoppingCart, FiHeart, FiLogOut, FiUser } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
         My app
        </Link>
        <nav className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FiUser className="text-lg" />
            <span>{user?.name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700 hover:text-gray-900"
            title="خروج"
          >
            <FiLogOut className="text-xl" />
          </button>
          <Link
            href="/routes/cart"
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700 hover:text-gray-900"
          >
            <FiShoppingCart className="text-xl" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            href="/routes/wishlist"
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700 hover:text-gray-900"
          >
            <FiHeart className="text-xl" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

'use client';

import { useCart } from '@/context/CartContext';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    updateQuantity(productId, newQuantity);
  };

  if (items.length === 0) {
    return (
      <main className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">سبد خرید</h1>
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">سبد خرید شما خالی است</p>
          <Link
            href="/"
            className="text-blue-500 hover:text-blue-600 transition-colors"
          >
            مشاهده محصولات
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">سبد خرید</h1>
        <button
          onClick={clearCart}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          پاک کردن همه
        </button>
      </div>
      <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-4 flex gap-4"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 object-contain"
              />
              <div className="flex-1">
                <Link
                  href={`/products/${item.id}`}
                  className="text-lg font-semibold hover:text-blue-500 transition-colors"
                >
                  {item.title}
                </Link>
                <p className="text-xl font-bold text-blue-600 mt-2">
                  ${item.price.toFixed(2)}
                </p>

              </div>
              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-600 transition-colors"
                  aria-label="Remove from cart"
                >
                  <FiTrash2 className="text-xl" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300 transition-colors text-gray-700 hover:text-gray-900"
                    aria-label="Decrease quantity"
                  >

                    <FiMinus />
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300 transition-colors text-gray-700 hover:text-gray-900"
                    aria-label="Increase quantity"
                  >

                    <FiPlus />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}

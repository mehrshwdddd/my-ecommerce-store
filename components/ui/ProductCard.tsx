import { Product } from '@/types';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { FiHeart, FiEye } from 'react-icons/fi';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    showToast('محصول به سبد خرید اضافه شد', 'success');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    const action = isInWishlist(product.id) ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد';
    showToast(action, isInWishlist(product.id) ? 'info' : 'success');
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-md overflow-hidden bg-white flex flex-col">
      <div className="relative">
        <Link href={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-contain p-4"
          />
        </Link>
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 p-2 rounded-full transition-colors ${
            isInWishlist(product.id)
              ? 'bg-red-500 text-white'
              : 'bg-white text-gray-600'
          }`}
          aria-label="Toggle wishlist"
        >
          <FiHeart className={isInWishlist(product.id) ? 'fill-current' : ''} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/products/${product.id}`}>
          <h2 className="text-lg font-semibold mb-2 line-clamp-2 hover:text-blue-500 transition-colors">
            {product.title}
          </h2>
        </Link>
        <p className="text-gray-700 mb-2 text-sm line-clamp-2">
          {product.description}
        </p>
        <div className="mt-auto">
          <p className="text-xl font-bold text-blue-600 mb-4">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex gap-2">
            <Link
              href={`/products/${product.id}`}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded transition-colors"
            >
              <FiEye />
              مشاهده محصول
            </Link>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
            >
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
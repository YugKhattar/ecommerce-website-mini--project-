import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const onAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.title.slice(0, 36)}… added to cart`);
  };

  const onWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.info(
      wishlisted ? 'Removed from wishlist' : 'Saved to wishlist',
      { autoClose: 1600 }
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-shadow hover:shadow-glow dark:border-slate-800 dark:bg-slate-900/70"
    >
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-800/80">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-700 shadow-sm backdrop-blur dark:bg-slate-900/80 dark:text-primary-300">
            {product.category}
          </span>
          <button
            type="button"
            onClick={onWish}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-lg shadow-sm backdrop-blur transition hover:scale-105 dark:border-slate-700 dark:bg-slate-900/85 ${
              wishlisted ? 'text-rose-500' : 'text-slate-500'
            }`}
          >
            <FaHeart className={wishlisted ? 'fill-current' : ''} />
          </button>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 min-h-[2.5rem] font-display text-sm font-semibold text-slate-900 dark:text-white">
            {product.title}
          </h3>
          <div className="mt-2">
            <StarRating
              value={product.rating?.rate}
              count={product.rating?.count}
            />
          </div>
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {formatPrice(product.price)}
            </p>
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md transition hover:brightness-110 active:scale-95"
            >
              <FaShoppingCart />
              Add
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

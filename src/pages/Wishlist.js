import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-2xl font-bold">Wishlist is empty</h1>
        <Link to="/products" className="btn btn-primary mt-4">Explore Products</Link>
      </div>
    );
  }

  return (
    <section>
      <h1 className="mb-6 font-display text-3xl font-bold">Wishlist</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((product) => (
          <article key={product.id} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <img src={product.image} alt={product.title} className="h-40 w-full object-contain" />
            <h3 className="mt-3 line-clamp-2 font-semibold">{product.title}</h3>
            <p className="mt-2 font-bold text-primary-600">{formatPrice(product.price)}</p>
            <div className="mt-3 flex gap-2">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  addToCart(product, 1);
                  toast.success('Moved to cart');
                }}
              >
                Add to Cart
              </button>
              <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromWishlist(product.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


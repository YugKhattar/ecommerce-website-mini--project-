import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductGrid from '../components/ProductGrid';
import StarRating from '../components/StarRating';
import { fetchProductById, fetchProducts } from '../services/api';
import { formatPrice } from '../utils/formatPrice';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [p, list] = await Promise.all([fetchProductById(id), fetchProducts()]);
        setProduct(p);
        setAllProducts(list);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const related = useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [allProducts, product]);

  if (loading) return <LoadingSpinner label="Loading product..." />;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="space-y-10">
      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
        <img src={product.image} alt={product.title} className="h-80 w-full object-contain" />
        <div>
          <p className="text-xs uppercase tracking-wider text-primary-600">{product.category}</p>
          <h1 className="mt-2 font-display text-3xl font-bold">{product.title}</h1>
          <div className="mt-3"><StarRating value={product.rating?.rate} count={product.rating?.count} /></div>
          <p className="mt-4 text-slate-600 dark:text-slate-300">{product.description}</p>
          <p className="mt-5 text-3xl font-bold text-primary-600">{formatPrice(product.price)}</p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => {
                addToCart(product, 1);
                toast.success('Added to cart');
              }}
              className="btn btn-primary"
            >
              Add to Cart
            </button>
            <button onClick={() => toggleWishlist(product)} className="btn btn-outline-danger">
              {isInWishlist(product.id) ? 'Remove Wishlist' : 'Add Wishlist'}
            </button>
          </div>
          <Link to="/products" className="mt-4 inline-block text-sm text-primary-600">← Back to products</Link>
        </div>
      </div>
      <section>
        <h2 className="mb-5 text-2xl font-bold">Related products</h2>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}


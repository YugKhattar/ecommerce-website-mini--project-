import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';

/**
 * Shared catalog loader with loading / error state.
 * Used on Home and Products pages.
 */
export function useProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts();
        if (mounted) setProducts(data);
      } catch (e) {
        if (mounted) setError(e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return { products, loading, error };
}

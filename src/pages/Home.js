import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import CategoriesSection from '../components/CategoriesSection';
import TrendingSlider from '../components/TrendingSlider';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsletterSection from '../components/NewsletterSection';
import ProductGrid, { SectionHeading } from '../components/ProductGrid';
import SkeletonProductCard from '../components/SkeletonProductCard';
import { useProductCatalog } from '../hooks/useProductCatalog';
import { fetchCategories } from '../services/api';

export default function Home() {
  const { products, loading } = useProductCatalog();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch {
        setCategories([]);
      }
    })();
  }, []);

  const featured = products.slice(0, 8);

  return (
    <div className="space-y-12">
      <Hero />
      <section>
        <SectionHeading
          title="Featured products"
          subtitle="Handpicked products from the latest fake store catalog."
        />
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonProductCard key={i} />
            ))}
          </div>
        ) : (
          <ProductGrid products={featured} />
        )}
      </section>
      <CategoriesSection categories={categories} />
      <TrendingSlider products={products} />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}


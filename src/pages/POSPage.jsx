import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import CategoryFilter from '../components/pos/CategoryFilter';
import ProductGrid from '../components/pos/ProductGrid';
import OrderPanel from '../components/pos/OrderPanel';
import { useFirebaseData } from '../context/FirebaseDataContext';
import { useCart } from '../context/CartContext';

export default function POSPage() {
  const { products, categories, loading } = useFirebaseData();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    let result = products;
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }
    const q = search.toLowerCase().trim();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.sku && p.sku.toLowerCase().includes(q))
      );
    }
    return result;
  }, [products, selectedCategory, search]);

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-3 sm:p-4 min-h-0 max-w-[1600px] w-full mx-auto">
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          <div className="mb-3 sm:mb-4">
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>
          <div className="flex-1 overflow-y-auto min-h-0">
            <ProductGrid
              products={filteredProducts}
              loading={loading}
              onAddProduct={addToCart}
            />
          </div>
        </div>
        <div className="w-full lg:w-96 xl:w-[400px] flex-shrink-0 min-h-[380px] max-h-[65vh] lg:max-h-none lg:min-h-[calc(100vh-14rem)] lg:sticky lg:top-[7.5rem]">
          <OrderPanel />
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useProducts } from '../hooks/useProduct';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterSortBar from '../components/FilterSortBar';
import CartSidebar from '../components/CartSidebar';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [isCartOpen, setCartOpen] = useState(false);

  const { data: products = [], isLoading } = useProducts({ search, category, sortOrder });
  const { state, addItem, computeTotal } = useCart();

  const { totalBefore, discount, totalAfter } = computeTotal();

  return (
    <div className="relative p-4">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setCartOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded"
        >
          Cart ({state.items.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <FilterSortBar
        categoryFilter={category}
        setCategoryFilter={setCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        categories={['Dairy','Bakery','Fruits','Poultry']}
      />

      {isLoading ? (
        <div className="text-center mt-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => addItem(p)}
            />
          ))}
        </div>
      )}

      <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}



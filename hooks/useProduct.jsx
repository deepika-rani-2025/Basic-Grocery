'use client';

import { useQuery } from '@tanstack/react-query';

export function useProducts({ search = '', category = '', sortOrder = '' }) {
  return useQuery({
  queryKey: ['products', { search, category, sortOrder }],
  queryFn: async () => {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    let products = json.products ?? [];

    if (search) {
      const s = search.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(s));
    }
    if (category) {
      products = products.filter(p => p.category === category);
    }
    if (sortOrder === 'price-asc') {
      products = products.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      products = products.sort((a, b) => b.price - a.price);
    }
    return products;
  },
  keepPreviousData: true,
});

}

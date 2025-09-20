'use client';

import React from 'react';

export default function FilterSortBar({
  categoryFilter,
  setCategoryFilter,
  sortOrder,
  setSortOrder,
  categories = []
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 mb-6 text-blue-700">
      <div className="flex items-center space-x-2">
        <label htmlFor="category-filter" className="font-medium">Category:</label>
        <select
          id="category-filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <label htmlFor="sort-order" className="font-medium">Sort by price:</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">None</option>
          <option value="price-asc">Low to High</option>
          <option value="price-desc">High to Low</option>
        </select>
      </div>
    </div>
  );
}


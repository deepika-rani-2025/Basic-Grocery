'use client';

import React from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { state } = useCart();
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full bg-blue-950 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <div className="text-xl font-bold">Grocery Store</div>
        <div className="flex items-center space-x-4">
        </div>
      </div>
    </nav>
  );
}

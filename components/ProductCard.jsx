'use client';

import React from 'react';
import { useCart } from '../context/CartContext';
import CartIcon from './CartIcon';
import { toast } from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-sm bg-gray border border-gray-200 rounded-lg shadow overflow-hidden">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-gray-600 mt-2">₹{product.price}</p>
        <button
          onClick={handleAddToCart}
          className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <CartIcon width={20} height={20} className="mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}



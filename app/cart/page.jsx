'use client';

import React from 'react';
import { useCart } from '../../context/CartContext';
import CartSidebar from '../../components/CartSidebar';

export default function CartPage() {
  const { state, removeItem, computeTotal, undo } = useCart();
  const { totalBefore, discount, totalAfter } = computeTotal();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {state.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {state.items.map(item => (
            <div key={item.product.id} className="flex justify-between items-center border-b pb-2">
              <div>
                <p className="font-medium">{item.product.name}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <button
                className="px-2 py-1 bg-red-500 text-white rounded"
                onClick={() => removeItem(item.product.id)}
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-4 border-t pt-4">
            <div className="flex justify-between">
              <span>Total Before:</span>
              <span>₹{totalBefore.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount:</span>
              <span className="text-green-600">- ₹{discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span>₹{totalAfter.toFixed(2)}</span>
            </div>
            <div className="mt-4">
              <button
                className="px-4 py-2 bg-gray-200 rounded mr-2"
                onClick={undo}
              >
                Undo Last Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
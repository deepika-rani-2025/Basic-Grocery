'use client';

import React from 'react';
import { useCart } from '../context/CartContext';
import toast, { Toaster } from 'react-hot-toast';

export default function CartSidebar({ isOpen, onClose }) {
  const { state, removeItem, computeTotal, undo } = useCart();
  const { totalBefore, discount, totalAfter } = computeTotal();

  const handleBuyNow = () => {
    toast.success('Purchased successfully!');
    onClose();
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div className={`fixed top-0 right-0 h-full w-80 bg-blue-300 shadow-lg z-50 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300`}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold text-black">Your Cart</h2>
          <button onClick={onClose} className="text-black-500 hover:text-black-700 text-xl">&times;</button>
        </div>
        <div className="p-4 overflow-y-auto flex flex-col flex-grow text-green-600">
          {state.items.length === 0 && (
            <p className="text-center text-black-500 mt-4">Cart is empty</p>
          )}
          {state.items.map(item => (
            <div key={item.product.id} className="flex justify-between items-center mb-4">
              <div>
                <p className="font-medium text-green-600">{item.product.name}</p>
                <p className="text-sm text-black-500">Qty: {item.quantity}</p>
              </div>
              <button
                onClick={() => removeItem(item.product.id)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <div className="flex justify-between mb-2 text-blue-950">
            <span>Total Before:</span>
            <span>₹{totalBefore.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2 text-blue-950">
            <span>Discount:</span>
            <span className="text-green-600">- ₹{discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg text-blue-950">
            <span>Total:</span>
            <span>₹{totalAfter.toFixed(2)}</span>
          </div>
          <div className="mt-4 space-y-2">
            <button
              onClick={undo}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Undo Last Action
            </button>
            <button
              onClick={handleBuyNow}
              className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}




'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';


const initialState = {
  items: [],      
  coupon: null,   
  history: [],    
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, ...action.payload };
    case 'ADD_ITEM': {
      const { product } = action.payload;
      const idx = state.items.findIndex(i => i.product.id === product.id);
      let newItems;
      if (idx >= 0) {
        newItems = [...state.items];
        newItems[idx] = { ...newItems[idx], quantity: state.items[idx].quantity + 1 };
      } else {
        newItems = [...state.items, { product, quantity: 1 }];
      }
      return {
        ...state,
        items: newItems,
        history: [...state.history, { type: 'ADD_ITEM', product }]
      };
    }
    case 'REMOVE_ITEM': {
      const { productId } = action.payload;
      const newItems = state.items.filter(i => i.product.id !== productId);
      return {
        ...state,
        items: newItems,
        history: [...state.history, { type: 'REMOVE_ITEM', productId }]
      };
    }
    case 'UNDO': {
      const hist = [...state.history];
      if (hist.length === 0) return state;
      const last = hist.pop();
      let newState = { ...state, history: hist };
      if (last.type === 'ADD_ITEM') {
        const idx2 = newState.items.findIndex(i => i.product.id === last.product.id);
        if (idx2 >= 0) {
          const it = newState.items[idx2];
          if (it.quantity > 1) {
            newState.items[idx2] = { ...it, quantity: it.quantity - 1 };
          } else {
            newState.items = newState.items.filter(i => i.product.id !== last.product.id);
          }
        }
      } else if (last.type === 'REMOVE_ITEM') {
        const removedProduct = state.items.find(i => i.product.id === last.productId);
        if (removedProduct) {
          newState.items = [...newState.items, removedProduct];
        }
      } else if (last.type === 'APPLY_COUPON') {
        newState.coupon = null;
      } else if (last.type === 'CLEAR_COUPON') {
      }
      return newState;
    }
    case 'APPLY_COUPON': {
      const { coupon } = action.payload;
      return {
        ...state,
        coupon,
        history: [...state.history, { type: 'APPLY_COUPON', coupon }]
      };
    }
    case 'CLEAR_COUPON': {
      return {
        ...state,
        coupon: null,
        history: [...state.history, { type: 'CLEAR_COUPON' }]
      };
    }
    default:
      return state;
  }
}

const CartContext = createContext(undefined);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  function computeTotal() {
    const sum = state.items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    let discount = 0;

    if (sum >= 200) {
      discount += sum * 0.10;
    }

    if (state.coupon) {
      if (state.coupon.type === 'percent') {
        discount += sum * (state.coupon.discount / 100);
      } else if (state.coupon.type === 'fixed') {
        discount += state.coupon.discount;
      }
    }

    const totalAfter = sum - discount;
    return {
      totalBefore: sum,
      discount,
      totalAfter: totalAfter >= 0 ? totalAfter : 0
    };
  }

  const addItem = (product) => dispatch({ type: 'ADD_ITEM', payload: { product } });
  const removeItem = (productId) => dispatch({ type: 'REMOVE_ITEM', payload: { productId } });
  const undo = () => dispatch({ type: 'UNDO' });
  const applyCoupon = (coupon) => dispatch({ type: 'APPLY_COUPON', payload: { coupon } });
  const clearCoupon = () => dispatch({ type: 'CLEAR_COUPON' });

  return (
    <CartContext.Provider value={{
      state,
      addItem,
      removeItem,
      undo,
      applyCoupon,
      clearCoupon,
      computeTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

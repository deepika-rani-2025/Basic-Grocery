'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export function useCoupons() {
  const { data, isLoading, error } = useQuery(['coupons'], async () => {
    const resp = await fetch('/api/coupons');
    if (!resp.ok) {
      throw new Error('Failed to fetch coupons');
    }
    const json = await resp.json();
    return json.coupons; 
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState(null);

  const applyCoupon = () => {
    if (!data) {
      setCouponError('Coupons not loaded yet');
      return;
    }
    const found = data.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (found) {
      setAppliedCoupon(found);
      setCouponError(null);
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid coupon code');
    }
  };

  const clearCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
    setCouponCode('');
  };

  return {
    coupons: data || [],
    isLoading,
    error,
    couponCode,
    setCouponCode,
    appliedCoupon,
    couponError,
    applyCoupon,
    clearCoupon
  };
}

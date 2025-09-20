
const thresholdRules = [
  { minTotal: 200, percent: 10 },
  { minTotal: 500, percent: 15 },
  { minTotal: 1000, percent: 20 },
];

 
export function computeThresholdDiscount(totalBefore) {
  let discount = 0;
  for (const rule of thresholdRules) {
    if (totalBefore >= rule.minTotal) {
      discount = (totalBefore * rule.percent) / 100;
    }
  }
  return discount;
}

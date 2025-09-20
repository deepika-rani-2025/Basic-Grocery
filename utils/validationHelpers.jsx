
export function isValidCouponFormat(code) {
  if (!code || typeof code !== 'string') return false;
  const trimmed = code.trim();
  if (trimmed.length < 3) return false;
  const re = /^[A-Za-z0-9]+$/;
  return re.test(trimmed);
}
export function isValidQuantity(qty) {
  if (typeof qty !== 'number') return false;
  if (!Number.isInteger(qty)) return false;
  return qty > 0;
}


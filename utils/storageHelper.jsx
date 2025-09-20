

const CART_STATE_KEY = 'myGroceryApp_cartState';

export function saveCartState(stateObj) {
  if (typeof window === 'undefined') return;
  try {
    const str = JSON.stringify(stateObj);
    window.localStorage.setItem(CART_STATE_KEY, str);
  } catch (err) {
    console.error('Could not save cart state to localStorage', err);
  }
}


export function loadCartState() {
  if (typeof window === 'undefined') return null;
  try {
    const str = window.localStorage.getItem(CART_STATE_KEY);
    if (!str) return null;
    const parsed = JSON.parse(str);
    return parsed;
  } catch (err) {
    console.error('Could not load cart state from localStorage', err);
    return null;
  }
}

export function clearCartState() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CART_STATE_KEY);
  } catch (err) {
    console.error('Could not clear cart state from localStorage', err);
  }
}


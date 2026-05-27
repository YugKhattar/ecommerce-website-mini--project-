/** FakeStore API prices are in USD — show as INR for Indian users */
const USD_TO_INR = 83;

export const SHIPPING_INR = 99;

export function usdToInr(usd) {
  return Math.round((usd || 0) * USD_TO_INR);
}

/** Format USD amount as Indian Rupees (₹) */
export function formatPrice(usdAmount) {
  return `₹${usdToInr(usdAmount).toLocaleString('en-IN')}`;
}

/** Format a value already in INR */
export function formatInr(inrAmount) {
  return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
}

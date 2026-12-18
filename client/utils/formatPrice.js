const CURRENCY_SYMBOL = "₹";
const TWO_DECIMALS = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

// Formats a price (number or numeric string from Postgres) as "₹1,120.00".
export function formatPrice(value) {
  return `${CURRENCY_SYMBOL}${Number(value).toLocaleString("en-IN", TWO_DECIMALS)}`;
}

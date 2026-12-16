const CURRENCY_SYMBOL = "₹";

// Formats a price (number or numeric string from Postgres) as "₹120.00".
export function formatPrice(value) {
  return `${CURRENCY_SYMBOL}${Number(value).toFixed(2)}`;
}

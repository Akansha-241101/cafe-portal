// Adds up the totals of a list of orders (totals arrive as numeric strings).
export function sumTotals(orders) {
  return orders.reduce((sum, order) => sum + Number(order.total), 0);
}

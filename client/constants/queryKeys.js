export const QUERY_KEYS = {
  CATEGORIES: ["categories"],
  MENU_ITEMS: ["menu-items"],
  SEATING_AREAS: ["seating-areas"],
  TABLES: ["tables"],
  ORDERS: ["orders"],
  BILL: (orderId) => ["bill", orderId],
};

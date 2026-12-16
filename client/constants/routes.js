// App routes. Build links from here instead of typing paths inline.
export const ROUTES = {
  DASHBOARD: "/",
  CATEGORIES: "/categories",
  MENU: "/menu",
  SEATING_AREAS: "/seating-areas",
  TABLES: "/tables",
  ORDERS: "/orders",
  ORDER_NEW: "/orders/new",
  ORDER_BILL: (id) => `/orders/${id}`,
};

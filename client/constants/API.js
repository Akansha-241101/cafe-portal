// Backend base URL comes from client/.env.local (see .env.example).
const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export const REQUEST_TYPE = {
  GET: "get",
  POST: "post",
  PUT: "put",
  PATCH: "patch",
  DELETE: "delete",
};

export const API_URL = {
  // Seating areas
  GET_SEATING_AREAS: { url: `${BASE}/seating-areas`, type: REQUEST_TYPE.GET },
  CREATE_SEATING_AREA: {
    url: `${BASE}/seating-areas`,
    type: REQUEST_TYPE.POST,
  },
  UPDATE_SEATING_AREA: {
    url: `${BASE}/seating-areas`,
    type: REQUEST_TYPE.PUT,
  },
  DELETE_SEATING_AREA: {
    url: `${BASE}/seating-areas`,
    type: REQUEST_TYPE.DELETE,
  },

  // Tables
  GET_TABLES: { url: `${BASE}/tables`, type: REQUEST_TYPE.GET },
  CREATE_TABLE: { url: `${BASE}/tables`, type: REQUEST_TYPE.POST },
  UPDATE_TABLE: { url: `${BASE}/tables`, type: REQUEST_TYPE.PUT },
  DELETE_TABLE: { url: `${BASE}/tables`, type: REQUEST_TYPE.DELETE },

  // Categories
  GET_CATEGORIES: { url: `${BASE}/categories`, type: REQUEST_TYPE.GET },
  CREATE_CATEGORY: { url: `${BASE}/categories`, type: REQUEST_TYPE.POST },
  UPDATE_CATEGORY: { url: `${BASE}/categories`, type: REQUEST_TYPE.PUT },
  DELETE_CATEGORY: { url: `${BASE}/categories`, type: REQUEST_TYPE.DELETE },

  // Menu items
  GET_MENU_ITEMS: { url: `${BASE}/menu-items`, type: REQUEST_TYPE.GET },
  CREATE_MENU_ITEM: { url: `${BASE}/menu-items`, type: REQUEST_TYPE.POST },
  UPDATE_MENU_ITEM: { url: `${BASE}/menu-items`, type: REQUEST_TYPE.PUT },
  DELETE_MENU_ITEM: { url: `${BASE}/menu-items`, type: REQUEST_TYPE.DELETE },

  // Orders and bills
  GET_ORDERS: { url: `${BASE}/orders`, type: REQUEST_TYPE.GET },
  CREATE_ORDER: { url: `${BASE}/orders`, type: REQUEST_TYPE.POST },
  UPDATE_ORDER: { url: `${BASE}/orders`, type: REQUEST_TYPE.PATCH },
  GET_BILL: { url: `${BASE}/orders`, type: REQUEST_TYPE.GET },
};

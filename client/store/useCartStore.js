import { create } from "zustand";

// The order being built, before it is sent to the API.
export const useCartStore = create((set, get) => ({
  tableId: null,
  items: [],

  setTableId: (tableId) => set({ tableId: Number(tableId) }),

  // Adds a new item, or one more of an item already in the cart.
  addItem: (item) => {
    const existing = get().items.find((row) => row.menuItemId === item.menuItemId);
    if (existing) return get().setQuantity(item.menuItemId, existing.quantity + 1);
    set({ items: [...get().items, { ...item, quantity: 1 }] });
  },

  setQuantity: (menuItemId, quantity) =>
    set({
      items: get().items.map((row) =>
        row.menuItemId === menuItemId ? { ...row, quantity } : row,
      ),
    }),

  removeItem: (menuItemId) =>
    set({ items: get().items.filter((row) => row.menuItemId !== menuItemId) }),

  clear: () => set({ tableId: null, items: [] }),
}));

export const getCartTotal = (items) =>
  items.reduce((sum, row) => sum + row.unitPrice * row.quantity, 0);

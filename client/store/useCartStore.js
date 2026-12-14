import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  tableId: null,
  items: [],

  setTableId: (tableId) => set({ tableId: tableId ? Number(tableId) : null }),

  addItem: (item) => {
    const items = [...get().items];
    const index = items.findIndex((row) => row.menuItemId === item.menuItemId);
    if (index >= 0) {
      items[index] = {
        ...items[index],
        quantity: items[index].quantity + 1,
      };
    } else {
      items.push({ ...item, quantity: 1 });
    }
    set({ items });
  },

  setQuantity: (menuItemId, quantity) => {
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 1) return;
    set({
      items: get().items.map((row) =>
        row.menuItemId === menuItemId ? { ...row, quantity: qty } : row,
      ),
    });
  },

  removeItem: (menuItemId) =>
    set({ items: get().items.filter((row) => row.menuItemId !== menuItemId) }),

  clear: () => set({ tableId: null, items: [] }),
}));

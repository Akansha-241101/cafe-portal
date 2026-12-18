import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants/storageKeys";

export const useSidebarStore = create(
  persist(
    (set, get) => ({
      collapsed: false,
      toggleCollapsed: () => set({ collapsed: !get().collapsed }),
    }),
    { name: STORAGE_KEYS.SIDEBAR_COLLAPSED },
  ),
);

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants/storageKeys";

// Whether the desktop sidebar is collapsed, remembered in localStorage.
export const useSidebarStore = create(
  persist(
    (set, get) => ({
      collapsed: false,
      toggleCollapsed: () => set({ collapsed: !get().collapsed }),
    }),
    { name: STORAGE_KEYS.SIDEBAR_COLLAPSED },
  ),
);

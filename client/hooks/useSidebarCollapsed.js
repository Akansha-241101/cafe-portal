"use client";

import { useSyncExternalStore } from "react";
import { STORAGE_KEYS } from "@/constants/storageKeys";

// The collapsed state lives in localStorage. useSyncExternalStore reads it
// without a setState-in-effect, and returns `false` during server rendering.
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED) === "1";
}

function getServerSnapshot() {
  return false;
}

export function useSidebarCollapsed() {
  const collapsed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleCollapsed = () => {
    localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, collapsed ? "0" : "1");
    listeners.forEach((listener) => listener());
  };

  return { collapsed, toggleCollapsed };
}

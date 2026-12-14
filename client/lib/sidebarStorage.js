const KEY = "CM-sidebar-collapsed";

export function readSidebarCollapsed() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEY) === "1";
}

export function writeSidebarCollapsed(collapsed) {
  localStorage.setItem(KEY, collapsed ? "1" : "0");
}

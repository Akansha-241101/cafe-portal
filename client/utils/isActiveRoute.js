import { ROUTES } from "@/constants/routes";

// "New order" has its own link, so it must not also highlight "Orders"
export function isActiveRoute(pathname, href) {
  if (href === ROUTES.DASHBOARD || pathname === ROUTES.ORDER_NEW) {
    return pathname === href;
  }
  return pathname.startsWith(href);
}

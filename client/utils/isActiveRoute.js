import { ROUTES } from "@/constants/routes";

// Whether a nav link points to the current page or a page below it.
// "New order" has its own link, so it doesn't also light up "Orders".
export function isActiveRoute(pathname, href) {
  if (href === ROUTES.DASHBOARD || pathname === ROUTES.ORDER_NEW) {
    return pathname === href;
  }
  return pathname.startsWith(href);
}

// True when `href` is the current page or a parent of it.
// The dashboard ("/") only matches itself.
export function isActivePath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

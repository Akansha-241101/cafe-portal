import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/categories", label: "Categories" },
  { href: "/menu", label: "Menu" },
  { href: "/seating-areas", label: "Seating" },
  { href: "/tables", label: "Tables" },
  { href: "/orders", label: "Orders" },
];

export default function Nav() {
  return (
    <nav className="mb-6 flex flex-wrap gap-3 border-b border-gray-200 pb-3 text-sm">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-blue-700 hover:underline"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

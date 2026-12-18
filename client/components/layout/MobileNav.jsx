import ManageSheet from "@/components/layout/ManageSheet";
import MobileTab from "@/components/layout/MobileTab";
import { NAV_ITEMS } from "@/constants/nav";

// Bottom tabs on mobile, within thumb reach. "Manage" opens the setup pages.
export default function MobileNav() {
  // Service links are tabs, manage links go in the sheet
  const [service, manage] = NAV_ITEMS;

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 grid h-16 grid-cols-4 border-t bg-sidebar md:hidden"
    >
      {service.items.map((item) => (
        <MobileTab key={item.href} item={item} />
      ))}
      <ManageSheet items={manage.items} />
    </nav>
  );
}

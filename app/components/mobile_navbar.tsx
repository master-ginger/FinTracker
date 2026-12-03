"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Plus,
  House,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Tags,
  UserRound,
} from "lucide-react";

const navItems = [
//   {
//     label: "Home",
//     href: "/",
//     icon: House,
//   },
  {
    label: "Add",
    href: "/add-expense",
    icon: Plus,
  },
  {
    label: "Insights",
    href: "/insights",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Categories",
    href: "/add-type",
    icon: Tags,
  },
//   {
//     label: "Profile",
//     href: "/profile",
//     icon: UserRound,
//   },
];

export default function MobileNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 left-4 right-4 z-50
                    rounded-2xl bg-gray-200
                    shadow-xl px-2 py-3">

      <div className="flex items-center justify-around">

        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1
                text-xs transition-all
                ${active ? "text-black" : "text-gray-600"}`}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 1.8}
              />

              <span>{item.label}</span>
            </Link>
          );
        })}

      </div>
    </nav>
  );
}
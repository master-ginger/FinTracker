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
    <nav className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl bg-gray-200 px-2 py-3 shadow-xl md:bottom-0 md:left-0 md:right-auto md:top-0 md:flex md:h-screen md:w-60 md:flex-col md:rounded-none md:border-r md:border-gray-300 md:px-4 md:py-8 md:shadow-none">
      <div className="mb-10 hidden px-3 text-xl font-bold md:block">Finance Tracker</div>

      <div className="flex items-center justify-around md:flex-col md:items-stretch md:gap-2">

        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-xs transition-all md:flex-row md:gap-3 md:px-4 md:py-3 md:text-sm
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

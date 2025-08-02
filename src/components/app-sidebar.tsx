"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Home,
  Briefcase,
  User,
  Settings,
  HardHat,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Лента заказов" },
  { href: "/orders", icon: Briefcase, label: "Мои заказы" },
  { href: "/profile", icon: User, label: "Профиль" },
];

export default function AppSidebar() {
  const pathname = usePathname();

  const renderNavItems = (items: typeof navItems) => {
    return items.map((item) => {
      const isActive = pathname.startsWith(item.href);
      return (
        <Tooltip key={item.href}>
          <TooltipTrigger asChild>
            <Link
              href={item.href}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="sr-only">{item.label}</span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      );
    });
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <TooltipProvider>
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <Link
            href="/dashboard"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          >
            <HardHat className="h-5 w-5 transition-all group-hover:scale-110" />
            <span className="sr-only">САНТЕХНИК-72</span>
          </Link>
          {renderNavItems(navItems)}
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link
                    href="/settings"
                    className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                        pathname.startsWith('/settings') && "bg-accent text-accent-foreground"
                    )}
                    >
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Настройки</span>
                    </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Настройки</TooltipContent>
            </Tooltip>
           <Tooltip>
            <TooltipTrigger asChild>
                <Link
                href="/"
                className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                )}
                >
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Выйти</span>
                </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Выйти</TooltipContent>
            </Tooltip>
        </nav>
      </TooltipProvider>
    </aside>
  );
}


"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Home,
  Briefcase,
  User,
  Settings,
  PanelLeft,
  Search,
  HardHat,
  Bell,
  LogOut,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuClose,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { mockOrders } from "@/lib/placeholder-data";

export default function AppHeader() {
  const [showNotifications, setShowNotifications] = useState(true);
  const firstOpenOrder = mockOrders.find(order => order.status === 'open');

  const handleNotificationClick = () => {
    setShowNotifications(false);
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Открыть меню</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/dashboard"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <HardHat className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">САНТЕХНИК-72</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <Home className="h-5 w-5" />
              Лента заказов
            </Link>
            <Link
              href="/orders"
              className="flex items-center gap-4 px-2.5 text-foreground"
            >
              <Briefcase className="h-5 w-5" />
              Мои заказы
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <User className="h-5 w-5" />
              Профиль
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <Settings className="h-5 w-5" />
              Настройки
            </Link>
            <Link
              href="/"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-5 w-5" />
              Выйти
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      
      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Поиск заказов..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
           <div className="relative">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Уведомления</span>
              </Button>
               {showNotifications && (
                <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-xs font-semibold text-white">
                    2
                </div>
               )}
            </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel className="flex justify-between items-center">
            Уведомления
            <DropdownMenuClose asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-50 hover:opacity-100">
                <X className="h-4 w-4" />
              </Button>
            </DropdownMenuClose>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="flex flex-col items-start gap-2 whitespace-normal focus:bg-transparent">
              <p className="font-medium">Добро пожаловать в САНТЕХНИК-72!</p>
              <p className="text-muted-foreground text-xs">
                  Здравствуйте, спасибо за регистрацию. Очень рады, что Вы присоединились к нам. Начинайте получать заказы!
              </p>
              {firstOpenOrder && (
                <DropdownMenuClose asChild>
                    <Link href={`/orders/${firstOpenOrder.id}`} className="w-full" onClick={handleNotificationClick}>
                        <Button size="sm" className="w-full mt-2">Принять 1-й заказ</Button>
                    </Link>
                </DropdownMenuClose>
              )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Image
              src="https://placehold.co/36x36.png"
              width={36}
              height={36}
              alt="Аватар"
              className="overflow-hidden rounded-full"
              data-ai-hint="man avatar"
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link href="/profile">Профиль</Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/settings">Настройки</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link href="/">Выйти</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}


"use client";

import { useState } from "react";
import { mockOrders, mockUsers } from "@/lib/placeholder-data";
import OrderDetails from "@/components/orders/order-details";
import ChatPanel from "@/components/orders/chat-panel";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { Order, User } from "@/lib/types";

export default function OrderPage({ params }: { params: { id: string } }) {
  const initialOrder = mockOrders.find((o) => o.id === params.id);
  const client = initialOrder ? mockUsers[initialOrder.clientId] : undefined;
  
  const [order, setOrder] = useState<Order | undefined>(initialOrder);
  const [master, setMaster] = useState<User | undefined>(
    initialOrder?.masterId ? mockUsers[initialOrder.masterId] : undefined
  );
  
  // Mock current user as a master
  const currentMaster = mockUsers['user-2'];

  if (!order || !client) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Заказ не найден</h1>
        <p>Запрошенный заказ не удалось найти.</p>
      </div>
    );
  }

  const handleTakeOrder = () => {
    setOrder(prev => prev ? { ...prev, status: 'in_progress', masterId: currentMaster.id } : undefined);
    setMaster(currentMaster);
  };

  const TakeOrderButton = (
     <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="lg" className="w-full h-12 text-base">Взять в работу за {order.price} ₽</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Подтверждение действия</AlertDialogTitle>
          <AlertDialogDescription>
            Вы уверены, что хотите взять этот заказ в работу? После подтверждения вы станете ответственным исполнителем.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Отмена</AlertDialogCancel>
          <AlertDialogAction onClick={handleTakeOrder}>Да, взять в работу</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )

  const InProgressButtons = (
     <div className="w-full grid grid-cols-2 gap-3">
        <Button size="lg" variant="secondary" className="h-12 text-base">Фотоотчет</Button>
        <Button size="lg" className="h-12 text-base">Завершить заказ</Button>
    </div>
  )

  const CompletedButton = (
    <Button size="lg" className="w-full h-12 text-base">Оставить отзыв</Button>
  )

  const renderFooter = () => {
    switch (order.status) {
        case 'open':
            return TakeOrderButton;
        case 'in_progress':
            return InProgressButtons;
        case 'completed':
            return CompletedButton;
        default:
            return null;
    }
  }


  return (
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
      <div className="md:col-span-2 lg:col-span-3 flex flex-col">
        <div className="flex-grow">
          <OrderDetails order={order} client={client} master={master} />
        </div>
        <footer className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t mt-auto">
          <div className="p-4">
              {renderFooter()}
          </div>
        </footer>
      </div>
      <div className="md:col-span-1 lg:col-span-1">
        <ChatPanel />
      </div>
    </div>
  );
}

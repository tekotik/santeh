
"use client";

import { useState, useEffect } from "react";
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import type { Order, User } from "@/lib/types";

export default function OrderPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | undefined>(
    mockOrders.find((o) => o.id === params.id)
  );
  const [master, setMaster] = useState<User | undefined>(
    order?.masterId ? mockUsers[order.masterId] : undefined
  );
  const [masterHasActiveOrder, setMasterHasActiveOrder] = useState(false);
  
  const client = order ? mockUsers[order.clientId] : undefined;
  
  // Mock current user as a master
  const currentMaster = mockUsers['user-2'];

  useEffect(() => {
    // This check simulates determining if the current master has an active order.
    // In a real app, this would be a fetch to the backend.
    setMasterHasActiveOrder(
        mockOrders.some(o => o.masterId === currentMaster.id && o.status === 'in_progress')
    );
  }, [order, currentMaster.id]);


  if (!order || !client) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Заказ не найден</h1>
        <p>Запрошенный заказ не удалось найти.</p>
      </div>
    );
  }

  const handleTakeOrder = () => {
    // In a real app, this would be an API call.
    // Here, we just update the mock data state.
    const updatedOrder = { ...order, status: 'in_progress' as const, masterId: currentMaster.id };
    setOrder(updatedOrder);
    setMaster(currentMaster);
    
    // This is a mock update. In a real app, you'd update your data source.
    const orderIndex = mockOrders.findIndex(o => o.id === order.id);
    if (orderIndex !== -1) {
        mockOrders[orderIndex] = updatedOrder;
    }
  };

  const isTakeOrderDisabled = masterHasActiveOrder && order.status === 'open';

  const TakeOrderButton = (
     <AlertDialog>
      <AlertDialogTrigger asChild>
        <span className="w-full">
         <Button size="lg" className="w-full h-12 text-base" disabled={isTakeOrderDisabled}>
            Взять в работу за {order.price} ₽
        </Button>
        </span>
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
    if (order.masterId === currentMaster.id) {
        // This master is assigned to this order
        switch (order.status) {
            case 'in_progress':
                return InProgressButtons;
            case 'completed':
                return CompletedButton;
            default:
                return null;
        }
    } else {
        // This master is viewing an open order
        if(isTakeOrderDisabled){
            return (
                 <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            {/* The span is needed for the tooltip to work on a disabled button */}
                            <span className="w-full" tabIndex={0}> 
                                <Button size="lg" className="w-full h-12 text-base" disabled>
                                    Взять в работу за {order.price} ₽
                                </Button>
                            </span>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>У вас уже есть активный заказ. Завершите его, чтобы взять новый.</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )
        }
        return TakeOrderButton;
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

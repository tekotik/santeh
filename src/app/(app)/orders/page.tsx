import OrderCard from "@/components/dashboard/order-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockOrders } from "@/lib/placeholder-data";
import type { Order } from "@/lib/types";

export default function MyOrdersPage() {
  const currentMasterId = 'user-2'; 
  const myOrders = mockOrders.filter(order => order.masterId === currentMasterId);

  const inProgressOrders = myOrders.filter(order => order.status === 'in_progress');
  const completedOrders = myOrders.filter(order => order.status === 'completed');

  const renderOrderList = (orders: Order[]) => {
    if (orders.length === 0) {
      return <p className="text-muted-foreground mt-4 text-center">Здесь пока ничего нет.</p>;
    }
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col w-full gap-6">
       <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Мои заказы</h1>
            <p className="text-muted-foreground">Просмотр и управление вашими текущими и завершенными заказами.</p>
        </div>
        <Tabs defaultValue="in_progress" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="in_progress">В работе ({inProgressOrders.length})</TabsTrigger>
                <TabsTrigger value="completed">Завершенные ({completedOrders.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="in_progress">
                {renderOrderList(inProgressOrders)}
            </TabsContent>
            <TabsContent value="completed">
                {renderOrderList(completedOrders)}
            </TabsContent>
        </Tabs>
    </div>
  );
}

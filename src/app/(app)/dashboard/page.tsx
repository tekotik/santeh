import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import OrderFilters from "@/components/dashboard/order-filters";
import OrderCard from "@/components/dashboard/order-card";
import { mockOrders } from "@/lib/placeholder-data";

export default function DashboardPage() {
  const openOrders = mockOrders.filter(order => order.status === 'open');
  const masterHasActiveOrder = mockOrders.some(order => order.masterId === 'user-2' && order.status === 'in_progress');

  return (
    <div className="flex flex-col w-full gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Доступные заказы</h1>
        <Link href="/orders/new">
            <Button size="sm">
                <PlusCircle className="h-4 w-4 mr-2" />
                Создать
            </Button>
        </Link>
      </div>
      <OrderFilters />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {openOrders.map((order) => (
          <OrderCard key={order.id} order={order} masterHasActiveOrder={masterHasActiveOrder}/>
        ))}
      </div>
    </div>
  );
}

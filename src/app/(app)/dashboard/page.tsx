import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import OrderFilters from "@/components/dashboard/order-filters";
import OrderCard from "@/components/dashboard/order-card";
import { mockOrders } from "@/lib/placeholder-data";

export default function DashboardPage() {
  const openOrders = mockOrders.filter(order => order.status === 'open');

  return (
    <div className="flex flex-col w-full">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-semibold">Доступные заказы</h1>
        <div className="ml-auto flex items-center gap-2">
            <Link href="/orders/new">
                <Button>
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Создать заказ
                </Button>
            </Link>
        </div>
      </div>
      <OrderFilters />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {openOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}

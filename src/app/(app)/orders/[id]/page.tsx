import { mockOrders, mockUsers } from "@/lib/placeholder-data";
import OrderDetails from "@/components/orders/order-details";
import ChatPanel from "@/components/orders/chat-panel";

export default function OrderPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.id === params.id);
  const client = order ? mockUsers[order.clientId] : undefined;
  const master = order?.masterId ? mockUsers[order.masterId] : undefined;

  if (!order || !client) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p>The requested order could not be located.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
      <div className="md:col-span-2 lg:col-span-3">
        <OrderDetails order={order} client={client} master={master} />
      </div>
      <div className="md:col-span-1 lg:col-span-1">
        <ChatPanel />
      </div>
    </div>
  );
}

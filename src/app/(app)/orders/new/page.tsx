import CreateOrderForm from "@/components/orders/create-order-form";

export default function NewOrderPage() {
  return (
    <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Создать новый заказ</h1>
        <CreateOrderForm />
    </div>
  );
}

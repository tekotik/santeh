
import Image from "next/image";
import Link from "next/link";
import type { Order } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderCardProps {
  order: Order;
  masterHasActiveOrder?: boolean;
}

export default function OrderCard({ order, masterHasActiveOrder }: OrderCardProps) {
  const urgencyStyles: { [key in Order['urgency']]: string } = {
    'Срочно': 'text-red-600 border-red-500/50 bg-red-500/10 hover:bg-red-500/20',
    'Высокая': 'text-yellow-600 border-yellow-500/50 bg-yellow-500/10 hover:bg-yellow-500/20',
    'Средняя': 'text-blue-600 border-blue-500/50 bg-blue-500/10 hover:bg-blue-500/20',
    'Низкая': 'text-gray-600 border-gray-500/50 bg-gray-500/10 hover:bg-gray-500/20',
  }

  const renderFooterButton = () => {
    if (order.status === 'open' && masterHasActiveOrder) {
      return (
        <Button size="sm" disabled>
          Заказ в работе
        </Button>
      );
    }
    return (
      <Link href={`/orders/${order.id}`}>
        <Button size="sm">
          Подробнее <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    );
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out group">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image
            src={order.imageUrl}
            alt={order.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={order['data-ai-hint']}
          />
           <Badge variant="outline" className={cn("absolute top-3 right-3 font-semibold", urgencyStyles[order.urgency])}>{order.urgency}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <Badge variant="secondary" className="font-normal self-start mb-3">{order.category}</Badge>
        <h3 className="text-lg font-bold mb-2 line-clamp-2 flex-grow">{order.title}</h3>
        <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1.5 flex-shrink-0" />
            <span className="truncate">{order.location}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center bg-muted/30">
        <p className="text-xl font-bold text-primary">{order.price} ₽</p>
        {renderFooterButton()}
      </CardFooter>
    </Card>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Order } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image
            src={order.imageUrl}
            alt={order.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={order['data-ai-hint']}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary">{order.category}</Badge>
            <Badge variant={order.urgency === 'Срочно' ? 'destructive' : 'outline'}>{order.urgency}</Badge>
        </div>
        <CardTitle className="text-lg mb-1 line-clamp-2">{order.title}</CardTitle>
        <CardDescription className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="truncate">{order.location}</span>
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center bg-muted/50">
        <p className="text-xl font-bold text-primary">${order.price}</p>
        <Link href={`/orders/${order.id}`}>
          <Button size="sm">Подробнее</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

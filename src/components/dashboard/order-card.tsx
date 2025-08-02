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
    <Card className="flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image
            src={order.imageUrl}
            alt={order.title}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
            data-ai-hint={order['data-ai-hint']}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary">{order.category}</Badge>
            <Badge variant={order.urgency === 'Срочно' ? 'destructive' : 'outline'}>{order.urgency}</Badge>
        </div>
        <CardTitle className="text-lg mb-1">{order.title}</CardTitle>
        <CardDescription className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1" />
            {order.location}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-xl font-bold text-primary">${order.price}</p>
        <Link href={`/orders/${order.id}`}>
          <Button>Взять в работу</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

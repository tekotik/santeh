import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Order, User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Clock,
  Tag,
  MapPin,
  CircleDollarSign,
  User as UserIcon,
  Wrench,
  CheckCircle,
  PlayCircle,
} from "lucide-react";

interface OrderDetailsProps {
  order: Order;
  client: User;
  master?: User;
}

const getStatusInfo = (status: Order["status"]) => {
  switch (status) {
    case "open":
      return { text: "Открыт", color: "bg-blue-500", icon: <Wrench className="h-4 w-4" /> };
    case "in_progress":
      return { text: "В работе", color: "bg-yellow-500", icon: <PlayCircle className="h-4 w-4" /> };
    case "completed":
      return { text: "Завершен", color: "bg-green-500", icon: <CheckCircle className="h-4 w-4" /> };
  }
};

export default function OrderDetails({ order, client, master }: OrderDetailsProps) {
  const statusInfo = getStatusInfo(order.status);

  const InfoPill = ({ icon, text }: { icon: React.ReactNode; text: string | number }) => (
    <div className="flex items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-sm">
      {icon}
      <span>{text}</span>
    </div>
  );

  const UserCard = ({ user, role }: { user: User, role: string }) => (
    <div>
        <h3 className="font-semibold text-lg mb-2">{role}</h3>
        <div className="flex items-center gap-4 rounded-lg border p-4">
            <Avatar className="h-12 w-12">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
        </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
                <CardTitle className="text-2xl font-bold mb-2">{order.title}</CardTitle>
                <div className="flex items-center gap-2 flex-wrap">
                    <div className={`flex items-center gap-1.5 text-white text-xs font-semibold px-2.5 py-1 rounded-full ${statusInfo.color}`}>
                        {statusInfo.icon}
                        {statusInfo.text}
                    </div>
                    <Badge variant="secondary">{order.urgency}</Badge>
                </div>
            </div>
            <div className="text-right flex-shrink-0">
                <p className="text-3xl font-bold text-primary">${order.price}</p>
                <p className="text-sm text-muted-foreground">Бюджет</p>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 mb-6">
          <Image
            src={order.imageUrl}
            alt={order.title}
            layout="fill"
            objectFit="cover"
            className="rounded-lg border"
            data-ai-hint={order['data-ai-hint']}
          />
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-2">Описание</h3>
          <p className="text-muted-foreground">{order.description}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
            <InfoPill icon={<Tag className="h-5 w-5 text-primary" />} text={order.category} />
            <InfoPill icon={<MapPin className="h-5 w-5 text-primary" />} text={order.location} />
            <InfoPill icon={<CircleDollarSign className="h-5 w-5 text-primary" />} text={`$${order.price}`} />
            <InfoPill icon={<Clock className="h-5 w-5 text-primary" />} text={new Date(order.createdAt).toLocaleDateString()} />
        </div>

        <Separator className="my-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UserCard user={client} role="Клиент" />
            {master ? <UserCard user={master} role="Мастер" /> : (
                <div>
                     <h3 className="font-semibold text-lg mb-2">Мастер</h3>
                     <div className="flex items-center justify-center text-center gap-4 rounded-lg border p-4 h-full bg-muted/50">
                        <p className="text-muted-foreground">Мастер еще не назначен.</p>
                     </div>
                </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        {order.status === 'open' && <Button size="lg">Взять в работу</Button>}
        {order.status === 'in_progress' && <Button size="lg" variant="secondary">Загрузить фотоотчет</Button>}
        {order.status === 'in_progress' && <Button size="lg">Отметить как выполненный</Button>}
        {order.status === 'completed' && <Button size="lg">Оставить отзыв</Button>}
      </CardFooter>
    </Card>
  );
}

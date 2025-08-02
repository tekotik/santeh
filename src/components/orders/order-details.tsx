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
  MessageSquare,
} from "lucide-react";

interface OrderDetailsProps {
  order: Order;
  client: User;
  master?: User;
}

const getStatusInfo = (status: Order["status"]) => {
  switch (status) {
    case "open":
      return { text: "Открыт", color: "bg-blue-100 text-blue-800", icon: <Wrench className="h-4 w-4 mr-1.5" /> };
    case "in_progress":
      return { text: "В работе", color: "bg-yellow-100 text-yellow-800", icon: <PlayCircle className="h-4 w-4 mr-1.5" /> };
    case "completed":
      return { text: "Завершен", color: "bg-green-100 text-green-800", icon: <CheckCircle className="h-4 w-4 mr-1.5" /> };
  }
};

const InfoItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) => (
    <div className="flex items-start">
        <div className="flex items-center text-muted-foreground w-32">
            {icon}
            <span className="ml-2.5">{label}</span>
        </div>
        <span className="font-medium text-foreground">{value}</span>
    </div>
);


const UserCard = ({ user, role }: { user: User, role: string }) => (
    <div>
        <h3 className="font-semibold text-lg mb-3">{role}</h3>
        <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-base">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="outline" size="icon" className="ml-auto">
                <MessageSquare className="h-5 w-5"/>
                <span className="sr-only">Написать сообщение</span>
            </Button>
        </div>
    </div>
  );

export default function OrderDetails({ order, client, master }: OrderDetailsProps) {
  const statusInfo = getStatusInfo(order.status);

  return (
    <Card className="rounded-2xl shadow-none border-none">
      <CardHeader className="p-0">
        <div className="relative w-full h-64 md:h-96">
            <Image
                src={order.imageUrl}
                alt={order.title}
                layout="fill"
                objectFit="cover"
                className="rounded-t-2xl"
                data-ai-hint={order['data-ai-hint']}
            />
             <div className="absolute top-4 left-4 flex items-center gap-2">
                 <Badge variant="secondary" className={statusInfo.color}>
                    {statusInfo.icon}
                    {statusInfo.text}
                 </Badge>
                 <Badge variant="secondary">{order.urgency}</Badge>
             </div>
        </div>
        <div className="p-4 md:p-6">
            <CardTitle className="text-2xl md:text-3xl font-bold leading-tight">{order.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 md:p-6 pt-0 space-y-6">
        <div>
            <p className="text-muted-foreground">{order.description}</p>
        </div>

        <Separator />
        
        <div className="space-y-4">
            <InfoItem icon={<Tag className="h-5 w-5" />} label="Категория" value={order.category} />
            <InfoItem icon={<MapPin className="h-5 w-5" />} label="Адрес" value={order.location} />
            <InfoItem icon={<CircleDollarSign className="h-5 w-5" />} label="Бюджет" value={`$${order.price}`} />
            <InfoItem icon={<Clock className="h-5 w-5" />} label="Опубликовано" value={new Date(order.createdAt).toLocaleDateString()} />
        </div>

        <Separator />

        <div className="space-y-6">
            <UserCard user={client} role="Клиент" />
            {master ? <UserCard user={master} role="Мастер" /> : (
                <div>
                     <h3 className="font-semibold text-lg mb-3">Мастер</h3>
                     <div className="flex items-center text-center gap-4 rounded-lg border-2 border-dashed p-4 h-full bg-muted/50">
                        <Wrench className="h-8 w-8 text-muted-foreground mx-auto"/>
                        <p className="text-muted-foreground flex-1 text-left">Мастер еще не назначен. Будьте первым, кто возьмет этот заказ!</p>
                     </div>
                </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="p-4 md:p-6 sticky bottom-0 bg-background/95 backdrop-blur-sm border-t mt-4">
        {order.status === 'open' && <Button size="lg" className="w-full">Взять в работу за ${order.price}</Button>}
        {order.status === 'in_progress' && (
            <div className="w-full grid grid-cols-2 gap-3">
                <Button size="lg" variant="secondary">Фотоотчет</Button>
                <Button size="lg">Завершить заказ</Button>
            </div>
        )}
        {order.status === 'completed' && <Button size="lg" className="w-full">Оставить отзыв</Button>}
      </CardFooter>
    </Card>
  );
}

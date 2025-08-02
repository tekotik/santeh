import Image from "next/image";
import {
  Card,
  CardContent,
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
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderDetailsProps {
  order: Order;
  client: User;
  master?: User;
}

const getStatusInfo = (status: Order["status"]) => {
  switch (status) {
    case "open":
      return { text: "Открыт", color: "bg-blue-100 text-blue-800 border-blue-200", icon: <Wrench className="h-4 w-4" /> };
    case "in_progress":
      return { text: "В работе", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: <PlayCircle className="h-4 w-4" /> };
    case "completed":
      return { text: "Завершен", color: "bg-green-100 text-green-800 border-green-200", icon: <CheckCircle className="h-4 w-4" /> };
  }
};

const InfoItem = ({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 text-muted-foreground w-5 h-5">{icon}</div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <div className="font-medium text-foreground">{children}</div>
        </div>
    </div>
);


const UserCard = ({ user, role }: { user: User, role: string }) => (
    <div className="bg-muted/40 p-4 rounded-lg">
        <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
                <p className="font-bold text-base">{user.name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
            </div>
            <Button variant="outline" size="icon">
                <MessageSquare className="h-5 w-5"/>
                <span className="sr-only">Написать сообщение</span>
            </Button>
        </div>
    </div>
  );

export default function OrderDetails({ order, client, master }: OrderDetailsProps) {
  const statusInfo = getStatusInfo(order.status);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full h-56 md:h-72">
          <Image
              src={order.imageUrl}
              alt={order.title}
              layout="fill"
              objectFit="cover"
              data-ai-hint={order['data-ai-hint']}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <main className="flex-grow -mt-12">
        <Card className="rounded-t-2xl shadow-none border-none bg-transparent">
          <CardHeader className="p-4 md:p-6 pb-2">
              <CardTitle className="text-2xl font-bold leading-tight">{order.title}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-2 space-y-6">
            <div className="flex items-center gap-2">
                 <Badge variant="secondary" className={cn("font-medium", statusInfo.color)}>
                    {statusInfo.icon}
                    <span className="ml-1.5">{statusInfo.text}</span>
                 </Badge>
                 <Badge variant="outline">{order.urgency}</Badge>
            </div>
            
            <Separator />
            
            <div className="space-y-5">
                <InfoItem icon={<MapPin />} label="Адрес">
                    <p>{order.location}</p>
                </InfoItem>
                <InfoItem icon={<Tag />} label="Категория">
                    <p>{order.category}</p>
                </InfoItem>
                <InfoItem icon={<CircleDollarSign />} label="Бюджет">
                    <p className="text-lg font-bold text-primary">${order.price}</p>
                </InfoItem>
                 <InfoItem icon={<Clock />} label="Опубликовано">
                    <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                </InfoItem>
            </div>
            
            <Separator />

            <div>
                <h3 className="font-bold text-lg mb-3">Описание проблемы</h3>
                <p className="text-muted-foreground">{order.description}</p>
            </div>

            <Separator />

            <div className="space-y-4">
                <h3 className="font-bold text-lg">Участники</h3>
                <UserCard user={client} role="Клиент" />
                {master ? <UserCard user={master} role="Мастер" /> : (
                    <div className="flex items-center text-center gap-4 rounded-lg border-2 border-dashed p-4 h-full bg-muted/50">
                        <Wrench className="h-8 w-8 text-muted-foreground mx-auto flex-shrink-0"/>
                        <div className="text-left">
                            <h4 className="font-semibold">Мастер еще не назначен</h4>
                            <p className="text-muted-foreground text-sm">Будьте первым, кто возьмет этот заказ!</p>
                        </div>
                    </div>
                )}
            </div>
          </CardContent>
        </Card>
      </main>
      
      <footer className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t mt-auto">
        <div className="p-4">
            {order.status === 'open' && <Button size="lg" className="w-full h-12 text-base">Взять в работу за ${order.price}</Button>}
            {order.status === 'in_progress' && (
                <div className="w-full grid grid-cols-2 gap-3">
                    <Button size="lg" variant="secondary" className="h-12 text-base">Фотоотчет</Button>
                    <Button size="lg" className="h-12 text-base">Завершить заказ</Button>
                </div>
            )}
            {order.status === 'completed' && <Button size="lg" className="w-full h-12 text-base">Оставить отзыв</Button>}
        </div>
      </footer>
    </div>
  );
}

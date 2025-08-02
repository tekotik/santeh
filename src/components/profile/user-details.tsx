import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Edit } from "lucide-react";
import type { User } from "@/lib/types";

interface UserDetailsProps {
    user: User;
}

const StarRating = ({ rating, count }: { rating: number, count: number }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`h-6 w-6 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
        ))}
      </div>
      <span className="text-muted-foreground text-sm">{rating.toFixed(1)} из {count} отзывов</span>
    </div>
);

const InfoCard = ({ title, children }: { title: string, children: React.ReactNode}) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
)

export default function UserDetails({ user }: UserDetailsProps) {
    return (
        <div className="space-y-6">
            <Card className="overflow-hidden">
                <CardHeader className="p-0">
                    <div className="bg-muted h-24" />
                </CardHeader>
                <CardContent className="pt-14 text-center relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Avatar className="h-28 w-28 border-4 border-background">
                            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="man avatar" />
                            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </div>
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-muted-foreground">{user.email}</p>
                        <Badge variant={user.role === 'master' ? 'default' : 'secondary'}>{user.role === 'master' ? 'Мастер' : 'Клиент'}</Badge>
                    </div>
                </CardContent>
            </Card>

            {user.role === 'master' && (
                <InfoCard title="Мой рейтинг">
                    <StarRating rating={user.rating} count={user.reviewsCount} />
                </InfoCard>
            )}

            <InfoCard title="Обо мне">
                <p className="text-muted-foreground">
                    Опытный и надежный мастер, специализирующийся на сантехнических и электромонтажных работах. Стремлюсь предоставлять высококачественные услуги и обеспечивать удовлетворенность клиентов. Нахожусь в Спрингфилде и обслуживаю прилегающие районы.
                </p>
            </InfoCard>

            <Button className="w-full" size="lg">
                <Edit className="mr-2 h-4 w-4" />
                Редактировать профиль
            </Button>
        </div>
    );
}

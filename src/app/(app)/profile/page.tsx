import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UserDetails from "@/components/profile/user-details";
import ReviewsList from "@/components/profile/reviews-list";
import IncomeChart from "@/components/profile/income-chart";
import { mockUsers, mockReviews } from "@/lib/placeholder-data";

export default function ProfilePage() {
  const user = mockUsers['user-2']; // Mocking the master user
  const reviews = mockReviews;

  return (
    <div className="flex flex-col w-full">
        <div className="space-y-2 mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Мой профиль</h1>
            <p className="text-muted-foreground">Управляйте своей информацией, отзывами и статистикой.</p>
        </div>
        <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 mb-4">
                <TabsTrigger value="details">Детали</TabsTrigger>
                <TabsTrigger value="reviews">Отзывы</TabsTrigger>
                <TabsTrigger value="statistics">Статистика</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
                <UserDetails user={user} />
            </TabsContent>
            <TabsContent value="reviews">
                <ReviewsList reviews={reviews} />
            </TabsContent>
            <TabsContent value="statistics">
                <IncomeChart />
            </TabsContent>
        </Tabs>
    </div>
  );
}

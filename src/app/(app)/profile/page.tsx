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
        <h1 className="text-2xl font-semibold mb-6">My Profile</h1>
        <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4">
                <TabsTrigger value="details">Profile Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="statistics">Statistics</TabsTrigger>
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

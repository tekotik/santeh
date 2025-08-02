import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { User } from "@/lib/types";

interface UserDetailsProps {
    user: User;
}

const StarRating = ({ rating, count }: { rating: number, count: number }) => (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
        ))}
      </div>
      <span className="text-muted-foreground text-sm">({rating.toFixed(1)} from {count} reviews)</span>
    </div>
);

export default function UserDetails({ user }: UserDetailsProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="text-2xl">Personal Information</CardTitle>
                    <CardDescription>View and manage your personal details.</CardDescription>
                </div>
                <Button>Edit Profile</Button>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-muted-foreground">{user.email}</p>
                        <Badge variant={user.role === 'master' ? 'default' : 'secondary'}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</Badge>
                    </div>
                </div>

                {user.role === 'master' && (
                    <div className="space-y-2">
                        <h3 className="font-semibold">My Rating</h3>
                        <StarRating rating={user.rating} count={user.reviewsCount} />
                    </div>
                )}

                <div className="space-y-2">
                    <h3 className="font-semibold">About Me</h3>
                    <p className="text-muted-foreground">
                        Experienced and reliable master specializing in plumbing and electrical work. Committed to providing high-quality service and ensuring customer satisfaction. Based in Springfield and serving surrounding areas.
                    </p>
                </div>

            </CardContent>
        </Card>
    );
}

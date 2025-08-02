import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import type { Review } from "@/lib/types";

interface ReviewsListProps {
    reviews: Review[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Мои отзывы</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {reviews.length > 0 ? (
                    reviews.map(review => (
                        <div key={review.id} className="p-4 border rounded-lg">
                            <div className="flex items-center mb-2">
                                <Avatar className="h-10 w-10 mr-4">
                                    <AvatarImage src={review.author.avatarUrl} alt={review.author.name} />
                                    <AvatarFallback>{review.author.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-grow">
                                    <p className="font-semibold">{review.author.name}</p>
                                    <p className="text-sm text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                      <Star key={i} className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground pl-14">{review.comment}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-muted-foreground text-center py-8">Отзывов пока нет.</p>
                )}
            </CardContent>
        </Card>
    );
}

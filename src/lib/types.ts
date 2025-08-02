export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'master' | 'client';
  rating: number;
  reviewsCount: number;
};

export type Review = {
  id: string;
  author: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Order = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  'data-ai-hint'?: string;
  category: 'Plumbing' | 'Electrical' | 'Carpentry' | 'Painting' | 'Other';
  price: number;
  urgency: 'Urgent' | 'High' | 'Medium' | 'Low';
  location: string;
  status: 'open' | 'in_progress' | 'completed';
  clientId: string;
  masterId?: string;
  createdAt: string;
};

export type Message = {
    id: string;
    text: string;
    senderId: string;
    timestamp: number;
    avatarUrl: string;
};

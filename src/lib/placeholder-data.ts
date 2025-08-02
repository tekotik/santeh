import type { User, Order, Review, Message } from './types';

export const mockUsers: Record<string, User> = {
  'user-1': {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatarUrl: 'https://placehold.co/100x100.png',
    role: 'client',
    rating: 0,
    reviewsCount: 0,
  },
  'user-2': {
    id: 'user-2',
    name: 'Bob Williams',
    email: 'bob@example.com',
    avatarUrl: 'https://placehold.co/100x100.png',
    role: 'master',
    rating: 4.8,
    reviewsCount: 24,
  },
  'user-3': {
    id: 'user-3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    avatarUrl: 'https://placehold.co/100x100.png',
    role: 'master',
    rating: 4.5,
    reviewsCount: 15,
  },
};

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    title: 'Fix leaky kitchen sink',
    description: 'The faucet in the kitchen is constantly dripping. It needs to be repaired or replaced. Please also check the pipes underneath for any signs of damage.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'leaky faucet',
    category: 'Plumbing',
    price: 150,
    urgency: 'Urgent',
    location: 'Springfield, IL',
    status: 'open',
    clientId: 'user-1',
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: 'order-2',
    title: 'Install new ceiling fan',
    description: 'Need a licensed electrician to install a new ceiling fan in the master bedroom. The wiring is already in place from a previous fixture.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'ceiling fan',
    category: 'Electrical',
    price: 250,
    urgency: 'Medium',
    location: 'Shelbyville, IL',
    status: 'open',
    clientId: 'user-1',
    createdAt: '2024-05-19T14:30:00Z',
  },
  {
    id: 'order-3',
    title: 'Assemble IKEA bookshelf',
    description: 'I have a new "BILLY" bookshelf from IKEA that needs to be assembled and secured to the wall. All parts and instructions are available.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'bookshelf assembly',
    category: 'Carpentry',
    price: 100,
    urgency: 'Low',
    location: 'Capital City, IL',
    status: 'in_progress',
    clientId: 'user-1',
    masterId: 'user-2',
    createdAt: '2024-05-18T09:00:00Z',
  },
  {
    id: 'order-4',
    title: 'Paint living room accent wall',
    description: 'Looking for a professional painter to paint one accent wall in our living room. Color is a dark teal, and we will provide the paint.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'painting wall',
    category: 'Painting',
    price: 300,
    urgency: 'High',
    location: 'Ogdenville, IL',
    status: 'completed',
    clientId: 'user-1',
    masterId: 'user-3',
    createdAt: '2024-05-15T11:00:00Z',
  },
];

export const mockReviews: Review[] = [
    {
        id: 'review-1',
        author: { id: 'user-1', name: 'Alice Johnson', avatarUrl: 'https://placehold.co/100x100.png' },
        rating: 5,
        comment: 'Bob did an amazing job with the ceiling fan. He was professional, quick, and cleaned up everything afterward. Highly recommend!',
        createdAt: '2024-05-19T18:00:00Z',
    },
    {
        id: 'review-2',
        author: { id: 'user-1', name: 'Alice Johnson', avatarUrl: 'https://placehold.co/100x100.png' },
        rating: 4,
        comment: "The bookshelf looks great, but it took a bit longer than expected. Overall, a good experience.",
        createdAt: '2024-05-20T12:00:00Z',
    }
];

export const mockMessages: Message[] = [
    { id: 'msg-1', text: "Hi, I'm interested in the sink repair job. When is a good time to take a look?", senderId: 'user-2', timestamp: Date.now() - 5 * 60 * 1000, avatarUrl: mockUsers['user-2'].avatarUrl },
    { id: 'msg-2', text: "Hi Bob! Anytime tomorrow morning works for me. Does 10 AM sound good?", senderId: 'user-1', timestamp: Date.now() - 4 * 60 * 1000, avatarUrl: mockUsers['user-1'].avatarUrl },
    { id: 'msg-3', text: "Perfect, 10 AM it is. I'll see you then.", senderId: 'user-2', timestamp: Date.now() - 3 * 60 * 1000, avatarUrl: mockUsers['user-2'].avatarUrl },
];

import type { User, Order, Review, Message } from './types';

export const mockUsers: Record<string, User> = {
  'user-1': {
    id: 'user-1',
    name: 'Алиса Джонсон',
    email: 'alice@example.com',
    avatarUrl: 'https://placehold.co/100x100.png',
    role: 'client',
    rating: 0,
    reviewsCount: 0,
  },
  'user-2': {
    id: 'user-2',
    name: 'Боб Уильямс',
    email: 'bob@example.com',
    avatarUrl: 'https://placehold.co/100x100.png',
    role: 'master',
    rating: 4.8,
    reviewsCount: 24,
  },
  'user-3': {
    id: 'user-3',
    name: 'Чарли Браун',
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
    title: 'Починить протекающий кухонный кран',
    description: 'Кран на кухне постоянно капает. Его нужно отремонтировать или заменить. Пожалуйста, также проверьте трубы под ним на наличие повреждений.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'leaky faucet',
    category: 'Сантехника',
    price: 150,
    urgency: 'Срочно',
    location: 'Спрингфилд, ИЛ',
    status: 'open',
    clientId: 'user-1',
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: 'order-2',
    title: 'Установить новый потолочный вентилятор',
    description: 'Нужен лицензированный электрик для установки нового потолочного вентилятора в главной спальне. Проводка уже проложена от предыдущего светильника.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'ceiling fan',
    category: 'Электрика',
    price: 250,
    urgency: 'Средняя',
    location: 'Шелбивилль, ИЛ',
    status: 'open',
    clientId: 'user-1',
    createdAt: '2024-05-19T14:30:00Z',
  },
  {
    id: 'order-3',
    title: 'Собрать книжный шкаф IKEA',
    description: 'У меня есть новый книжный шкаф "BILLY" из IKEA, который нужно собрать и прикрепить к стене. Все детали и инструкции имеются.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'bookshelf assembly',
    category: 'Плотницкие работы',
    price: 100,
    urgency: 'Низкая',
    location: 'Кэпитал-Сити, ИЛ',
    status: 'in_progress',
    clientId: 'user-1',
    masterId: 'user-2',
    createdAt: '2024-05-18T09:00:00Z',
  },
  {
    id: 'order-4',
    title: 'Покрасить акцентную стену в гостиной',
    description: 'Ищу профессионального маляра для покраски одной акцентной стены в нашей гостиной. Цвет - темный бирюзовый, краску предоставим.',
    imageUrl: 'https://placehold.co/600x400.png',
    'data-ai-hint': 'painting wall',
    category: 'Малярные работы',
    price: 300,
    urgency: 'Высокая',
    location: 'Огденвилль, ИЛ',
    status: 'completed',
    clientId: 'user-1',
    masterId: 'user-3',
    createdAt: '2024-05-15T11:00:00Z',
  },
];

export const mockReviews: Review[] = [
    {
        id: 'review-1',
        author: { id: 'user-1', name: 'Алиса Джонсон', avatarUrl: 'https://placehold.co/100x100.png' },
        rating: 5,
        comment: 'Боб отлично справился с работой по установке потолочного вентилятора. Он был профессионален, быстр и все убрал за собой. Очень рекомендую!',
        createdAt: '2024-05-19T18:00:00Z',
    },
    {
        id: 'review-2',
        author: { id: 'user-1', name: 'Алиса Джонсон', avatarUrl: 'https://placehold.co/100x100.png' },
        rating: 4,
        comment: "Книжный шкаф выглядит отлично, но сборка заняла немного больше времени, чем ожидалось. В целом, хороший опыт.",
        createdAt: '2024-05-20T12:00:00Z',
    }
];

export const mockMessages: Message[] = [
    { id: 'msg-1', text: "Здравствуйте, меня интересует работа по ремонту крана. Когда удобно было бы посмотреть?", senderId: 'user-2', timestamp: Date.now() - 5 * 60 * 1000, avatarUrl: mockUsers['user-2'].avatarUrl },
    { id: 'msg-2', text: "Здравствуйте, Боб! Мне подходит любое время завтра утром. Как насчет 10 утра?", senderId: 'user-1', timestamp: Date.now() - 4 * 60 * 1000, avatarUrl: mockUsers['user-1'].avatarUrl },
    { id: 'msg-3', text: "Отлично, договорились на 10 утра. Увидимся.", senderId: 'user-2', timestamp: Date.now() - 3 * 60 * 1000, avatarUrl: mockUsers['user-2'].avatarUrl },
];

# **App Name**: WorkMan

## Core Features:

- Registration and login: Registration and login using Email/password, Google Sign-In, and SMS-verification (Firebase Auth). Roles: Master (executor) and Client ( заказчик, опционально).
- Order Feed: Order feed with filters: Category, Radius search (Google Maps + geocoding), Price, urgency. Order card: Description, photo of the problem. Button "Take the job".
- Order Processing: Working with an order. For the master: Chat with the client (Firestore Realtime DB), Photo report (Firebase Storage), Completion mark. For the client (if we implement): Creating an order with a description + photo, Payment (integration with ЮKassa or Stripe).
- Profile and Statistics: Personal account of the master: Rating, reviews, Income charts (using Firebase Analytics or Syncfusion Charts), Notifications (Firebase Cloud Messaging).
- Admin Panel (optional): Web interface on Flutter Web or React. User management, bans, moderation of orders.

## Style Guidelines:

- Style: Minimalism + Tailwind-approach (utilitarian classes).
- Ready-made libraries: `flutter_tailwind` or custom implementation. Ready-made components: Material 3 + `flutter_speed_dial`, `cached_network_image`.
- Main screen: Order feed (as in Uber, but for repair), Side menu (profile, statistics, settings).
- Modern and beautiful colors
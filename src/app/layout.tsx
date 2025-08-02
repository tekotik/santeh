import type {Metadata} from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'САНТЕХНИК-72',
  description: 'Найдите мастеров или выполните работу.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`font-sans antialiased ${manrope.variable}`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import { AuthForm } from '@/components/auth-form';
import { HardHat } from 'lucide-react';

export default function AuthenticationPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[380px]">
        <div className="flex flex-col items-center space-y-2 text-center">
          <HardHat className="h-10 w-10 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            САНТЕХНИК-72
          </h1>
          <p className="text-sm text-muted-foreground">
            Войдите в аккаунт или создайте новый, чтобы начать.
          </p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}

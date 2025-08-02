import { AuthForm } from '@/components/auth-form';
import { HardHat } from 'lucide-react';

export default function AuthenticationPage() {
  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <HardHat className="mr-2 h-8 w-8" />
          САНТЕХНИК-72
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;Лучшая платформа для связи с квалифицированными специалистами или для поиска вашей следующей работы. Эффективно, надежно и удобно для пользователя.&rdquo;
            </p>
            <footer className="text-sm">Команда САНТЕХНИК-72</footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8 h-full flex items-center justify-center bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Добро пожаловать в САНТЕХНИК-72
            </h1>
            <p className="text-sm text-muted-foreground">
              Войдите в свою учетную запись или создайте новую, чтобы начать.
            </p>
          </div>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}

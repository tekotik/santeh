import { AuthForm } from '@/components/auth-form';
import { HardHat } from 'lucide-react';

export default function AuthenticationPage() {
  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <HardHat className="mr-2 h-8 w-8" />
          WorkMan
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;The best platform to connect with skilled professionals or to find your next job. Efficient, reliable, and user-friendly.&rdquo;
            </p>
            <footer className="text-sm">The WorkMan Team</footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8 h-full flex items-center justify-center bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome to WorkMan
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in to your account or create a new one to get started.
            </p>
          </div>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}

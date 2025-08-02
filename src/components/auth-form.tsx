
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email({ message: "Неверный адрес электронной почты." }),
  password: z.string().min(1, { message: "Пароль обязателен." }),
});

const registerSchema = z.object({
  name: z.string().min(2, { message: "Имя должно содержать не менее 2 символов." }),
  email: z.string().email({ message: "Неверный адрес электронной почты." }),
  password: z.string().min(8, { message: "Пароль должен содержать не менее 8 символов." }),
  role: z.enum(["master", "client"], { required_error: "Вы должны выбрать роль." }),
});

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-62.2 62.2C337.3 103.2 295.6 88 248 88c-88.3 0-160 71.7-160 160s71.7 160 160 160c92.6 0 145.5-68.2 149.9-105.5H248V261.8h232.2c5.9 32.7 8.9 66.8 8.9 100.2z"></path>
    </svg>
);

export function AuthForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", role: "client" },
  });

  const handleAuthSuccess = () => {
    router.push('/dashboard');
  };

  const onLogin = () => {
    handleAuthSuccess();
  };
  
  const onRegister = (values: z.infer<typeof registerSchema>) => {
    setIsLoading(true);
    console.log("Register submitted", values);
    setTimeout(() => {
      setIsLoading(false);
      handleAuthSuccess();
    }, 1000);
  };

  const onGoogleSignIn = () => {
    setIsLoading(true);
    console.log("Google Sign-In initiated");
    setTimeout(() => {
      setIsLoading(false);
      handleAuthSuccess();
    }, 1000);
  }

  const LoadingSpinner = () => <Loader2 className="mr-2 h-4 w-4 animate-spin" />;

  return (
    <div className="grid gap-6">
        { isRegister ? (
            <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                    <FormField control={registerForm.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Полное имя</FormLabel><FormControl><Input placeholder="Иван Иванов" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={registerForm.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="name@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={registerForm.control} name="password" render={({ field }) => (
                        <FormItem><FormLabel>Пароль</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={registerForm.control} name="role" render={({ field }) => (
                        <FormItem className="space-y-3"><FormLabel>Я...</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                            <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="client" /></FormControl><FormLabel className="font-normal">Клиент</FormLabel></FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="master" /></FormControl><FormLabel className="font-normal">Мастер</FormLabel></FormItem>
                        </RadioGroup></FormControl><FormMessage /></FormItem>
                    )}/>
                    <Button type="submit" className="w-full" disabled={isLoading}>{isLoading && <LoadingSpinner />}Создать аккаунт</Button>
                </form>
            </Form>
        ) : (
            <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                    <FormField control={loginForm.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="name@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={loginForm.control} name="password" render={({ field }) => (
                        <FormItem><FormLabel>Пароль</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                     <div className="grid grid-cols-2 gap-3">
                        <Button type="button" onClick={onLogin} className="w-full text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Войти как клиент</Button>
                        <Button type="button" onClick={onLogin} className="w-full text-white bg-gradient-to-r from-green-400 to-teal-500 hover:from-green-500 hover:to-teal-600 focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Войти как мастер</Button>
                    </div>
                </form>
            </Form>
        )}
        
        <div className="relative">
            <div className="absolute inset-0 flex items-center"><Separator /></div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Или продолжить с</span>
            </div>
        </div>

        <Button variant="outline" className="w-full" onClick={onGoogleSignIn} disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : <GoogleIcon />}
            Войти через Google
        </Button>

        <p className="px-8 text-center text-sm text-muted-foreground">
            {isRegister ? "Уже есть аккаунт? " : "Еще нет аккаунта? "}
            <button onClick={() => setIsRegister(!isRegister)} className="underline underline-offset-4 hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm">
                 {isRegister ? "Войти" : "Зарегистрироваться"}
            </button>
        </p>
    </div>
  );
}

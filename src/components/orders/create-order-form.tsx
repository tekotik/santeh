"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const orderSchema = z.object({
  title: z.string().min(5, { message: "Заголовок должен содержать не менее 5 символов." }),
  category: z.string({ required_error: "Пожалуйста, выберите категорию." }),
  description: z.string().min(20, { message: "Описание должно содержать не менее 20 символов." }),
  budget: z.coerce.number().min(1, { message: "Бюджет должен быть положительным числом." }),
  urgency: z.string({ required_error: "Пожалуйста, выберите уровень срочности." }),
  // image: z.any().optional(),
});

export default function CreateOrderForm() {
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof orderSchema>>({
        resolver: zodResolver(orderSchema),
        defaultValues: {
            title: "",
            description: "",
            budget: 0,
        },
    });

    function onSubmit(values: z.infer<typeof orderSchema>) {
        console.log(values);
        toast({
            title: "Заказ создан!",
            description: "Ваш заказ был успешно опубликован.",
        });
        router.push("/dashboard");
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Детали заказа</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Название заказа</FormLabel>
                  <FormControl>
                    <Input placeholder="например, Починить протекающий кухонный кран" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Категория</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Выберите категорию" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="plumbing">Сантехника</SelectItem>
                                <SelectItem value="electrical">Электрика</SelectItem>
                                <SelectItem value="carpentry">Плотницкие работы</SelectItem>
                                <SelectItem value="painting">Малярные работы</SelectItem>
                                <SelectItem value="other">Другое</SelectItem>
                            </SelectContent>
                        </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="urgency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Срочность</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Выберите уровень срочности" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="low">Низкая</SelectItem>
                                <SelectItem value="medium">Средняя</SelectItem>
                                <SelectItem value="high">Высокая</SelectItem>
                                <SelectItem value="urgent">Срочно</SelectItem>
                            </SelectContent>
                        </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Подробное описание</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Подробно опишите проблему..." {...field} rows={5}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Ваш бюджет (₽)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="например, 8000" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormItem>
              <FormLabel>Фотография проблемы</FormLabel>
              <FormControl>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Нажмите для загрузки</span> или перетащите</p>
                            <p className="text-xs text-muted-foreground">SVG, PNG, JPG или GIF (MAX. 800x400px)</p>
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" />
                    </label>
                </div> 
              </FormControl>
              <FormDescription>
                Четкая фотография помогает мастерам лучше понять проблему.
              </FormDescription>
              <FormMessage />
            </FormItem>

            <div className="flex justify-end">
                <Button type="submit">Опубликовать заказ</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

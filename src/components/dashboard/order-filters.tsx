import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ListFilter } from "lucide-react";

export default function OrderFilters() {
  return (
    <div className="p-4 bg-card rounded-xl border shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-2">
            <label className="text-sm font-medium text-muted-foreground" htmlFor="keyword-search">Ключевое слово</label>
            <Input id="keyword-search" placeholder="Поиск по ключевому слову..." />
        </div>
        <div>
            <label className="text-sm font-medium text-muted-foreground" htmlFor="category-filter">Категория</label>
            <Select>
              <SelectTrigger id="category-filter">
                <SelectValue placeholder="Все категории" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
                <SelectItem value="plumbing">Сантехника</SelectItem>
                <SelectItem value="electrical">Электрика</SelectItem>
                <SelectItem value="carpentry">Плотницкие работы</SelectItem>
                <SelectItem value="painting">Малярные работы</SelectItem>
                <SelectItem value="other">Другое</SelectItem>
              </SelectContent>
            </Select>
        </div>
        <div>
            <label className="text-sm font-medium text-muted-foreground" htmlFor="urgency-filter">Срочность</label>
            <Select>
              <SelectTrigger id="urgency-filter">
                <SelectValue placeholder="Любая срочность" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Любая срочность</SelectItem>
                <SelectItem value="urgent">Срочно</SelectItem>
                <SelectItem value="high">Высокая</SelectItem>
                <SelectItem value="medium">Средняя</SelectItem>
                <SelectItem value="low">Низкая</SelectItem>
              </SelectContent>
            </Select>
        </div>
        <Button className="w-full">
            <ListFilter className="h-4 w-4 mr-2" />
            Фильтр
        </Button>
      </div>
    </div>
  );
}

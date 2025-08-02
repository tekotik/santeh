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
    <div className="p-4 bg-card rounded-lg border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Input placeholder="Поиск по ключевому слову..." />
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Фильтр по категории" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="plumbing">Сантехника</SelectItem>
            <SelectItem value="electrical">Электрика</SelectItem>
            <SelectItem value="carpentry">Плотницкие работы</SelectItem>
            <SelectItem value="painting">Малярные работы</SelectItem>
            <SelectItem value="other">Другое</SelectItem>
          </SelectContent>
        </Select>
        <Input placeholder="Местоположение (например, город)" />
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Фильтр по срочности" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="urgent">Срочно</SelectItem>
            <SelectItem value="high">Высокая</SelectItem>
            <SelectItem value="medium">Средняя</SelectItem>
            <SelectItem value="low">Низкая</SelectItem>
          </SelectContent>
        </Select>
        <Button className="w-full lg:w-auto">
            <ListFilter className="h-4 w-4 mr-2" />
            Применить фильтры
        </Button>
      </div>
    </div>
  );
}

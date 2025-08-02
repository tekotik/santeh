import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ListFilter, Search } from "lucide-react";

export default function OrderFilters() {
  return (
    <div className="p-4 bg-card rounded-xl border">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Поиск по ключевому слову..." className="pl-10"/>
        </div>
        
        <Select>
            <SelectTrigger>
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

        <Button className="w-full lg:w-auto">
            <ListFilter className="h-4 w-4 mr-2" />
            Фильтровать
        </Button>
      </div>
    </div>
  );
}

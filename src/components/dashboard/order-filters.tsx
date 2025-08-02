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
    <div className="p-4 bg-card rounded-2xl border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:items-center lg:gap-4 gap-4">
        <Input placeholder="Поиск по ключевому слову, адресу..." className="lg:flex-grow"/>
        
        <Select>
            <SelectTrigger className="w-full lg:w-[200px]">
            <SelectValue placeholder="Все категории" />
            </SelectTrigger>
            <SelectContent>
            <SelectItem value="all">Все категории</SelectItem>
            <SelectItem value="plumbing">Сантехника</SelectItem>
            <SelectItem value="electrical">Электрика</SelectItem>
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

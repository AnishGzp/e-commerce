import {
  ChevronDown,
  Handbag,
  Heart,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { categories } from "@/config/item";
import { Input } from "../ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export default function Header() {
  const categoryOptions = Object.values(categories).map((category) => ({
    label: category.title,
    value: category.slug,
  }));

  return (
    <header className="px-6 py-2 border-b border-ring/50 ">
      <nav className="grid grid-cols-2 lg:grid-cols-[0.6fr_2fr_1fr] items-center gap-3">
        <div className="flex items-center gap-1">
          <Handbag className="text-brand size-6" />
          <h2 className="font-bold text-xl leading-none tracking-tight">
            Shop<span className="text-brand">Ease</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 lg:order-0 col-span-2 lg:col-span-1 order-3 w-full">
          <Select items={categoryOptions}>
            <SelectTrigger className="w-32.5">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {categoryOptions.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="flex items-center w-full">
            <Input
              placeholder="Search for products..."
              className="rounded-r-none"
            />
            <div className="bg-brand p-2 rounded-lg rounded-l-none hover:bg-brand/85 hover:cursor-pointer">
              <Search className="text-white size-4" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <div className="hidden min-[350px]:flex items-center gap-2 hover:cursor-pointer">
            <div className="relative">
              <Heart className="size-4" />
              <div className="absolute -top-2 -right-2 bg-brand rounded-full p-2 flex justify-center items-center size-3">
                <span className="text-[10px] text-white">1</span>
              </div>
            </div>
            <p className="text-sm tracking-tight">Wishlist</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer">
            <div className="relative">
              <ShoppingCart className="size-4 " />
              <div className="absolute -top-2 -right-2 bg-brand rounded-full p-2 flex justify-center items-center size-3">
                <span className="text-[10px] text-white">1</span>
              </div>
            </div>
            <p className="text-sm tracking-tight">Cart</p>
          </div>
          <div className="flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="flex items-center gap-1">
                  <User className="size-4" />
                  <ChevronDown className="size-3" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>
    </header>
  );
}

import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createMenuItem, getCategories, updateMenuItem } from "@/services";

// Adds a menu item, or edits it when `item` has an id.
export default function MenuItemForm({ item, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(item.name ?? "");
  const [price, setPrice] = useState(item.price ?? "");
  const [categoryId, setCategoryId] = useState(String(item.category_id ?? ""));

  const categories = useQuery({
    queryKey: QUERY_KEYS.CATEGORIES,
    queryFn: getCategories,
  });

  const save = useMutation({
    mutationFn: (data) =>
      item.id ? updateMenuItem(item.id, data) : createMenuItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MENU_ITEMS });
      toast.success("Menu item saved");
      onClose();
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't save the menu item"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price || !categoryId) {
      return toast.error("Name, price and category are required");
    }
    save.mutate({
      name,
      price: Number(price),
      category_id: Number(categoryId),
    });
  };

  return (
    <FormDialog
      title={item.id ? "Edit menu item" : "Add menu item"}
      pending={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">Price (₹)</Label>
        <Input
          id="price"
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger id="category" className="w-full">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.data?.map((category) => (
              <SelectItem key={category.id} value={String(category.id)}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {categories.error ? (
          <p className="text-destructive">Couldn&apos;t load categories.</p>
        ) : null}
        {categories.data?.length === 0 ? (
          <Link href={ROUTES.CATEGORIES} className="text-primary underline">
            Add a category first
          </Link>
        ) : null}
      </div>
    </FormDialog>
  );
}

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import FormField from "@/components/crud/FormField";
import NameField from "@/components/crud/NameField";
import SelectField from "@/components/crud/SelectField";
import { Input } from "@/components/ui/input";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createMenuItem, getCategories, updateMenuItem } from "@/services";

// Adds a menu item, or edits it when `item` has an id.
export default function MenuItemForm({ item, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(item.name ?? "");
  const [price, setPrice] = useState(item.price ?? "");
  const [categoryId, setCategoryId] = useState(String(item.category_id ?? ""));
  const [submitted, setSubmitted] = useState(false);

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

  const nameMissing = !name.trim();
  const priceInvalid = price === "" || Number(price) < 0;
  const categoryMissing = !categoryId;

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (nameMissing || priceInvalid || categoryMissing) return;
    save.mutate({
      name,
      price: Number(price),
      category_id: Number(categoryId),
    });
  };

  const priceError =
    submitted && priceInvalid ? "Enter a price of 0 or more." : undefined;

  return (
    <FormDialog
      title={item.id ? "Edit menu item" : "Add menu item"}
      submitLabel={item.id ? "Save changes" : "Add menu item"}
      pending={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <NameField
        value={name}
        onChange={setName}
        placeholder="For example, Flat White"
        error={submitted && nameMissing ? "Enter a name." : undefined}
      />
      <FormField id="price" label="Price (₹)" error={priceError}>
        <Input
          id="price"
          className="h-9"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          aria-invalid={Boolean(priceError)}
          aria-describedby={priceError ? "price-error" : undefined}
        />
      </FormField>
      <SelectField
        id="category"
        label="Category"
        placeholder="Select category"
        list={categories}
        emptyLink={{ href: ROUTES.CATEGORIES, label: "Add a category first" }}
        value={categoryId}
        onChange={setCategoryId}
        error={submitted && categoryMissing ? "Select a category." : undefined}
      />
    </FormDialog>
  );
}

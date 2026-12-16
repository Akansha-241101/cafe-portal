"use client";

import NameCrud from "@/components/crud/NameCrud";
import { QUERY_KEYS } from "@/constants/queryKeys";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/services";

export default function CategoriesPage() {
  return (
    <NameCrud
      title="Categories"
      itemLabel="category"
      description="Group menu items by category."
      queryKey={QUERY_KEYS.CATEGORIES}
      listFn={getCategories}
      createFn={createCategory}
      updateFn={updateCategory}
      deleteFn={deleteCategory}
    />
  );
}

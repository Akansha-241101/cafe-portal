"use client";

import NameCrud from "../components/NameCrud";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services";

export default function CategoriesPage() {
  return (
    <NameCrud
      title="Categories"
      queryKey="categories"
      listFn={getCategories}
      createFn={createCategory}
      updateFn={updateCategory}
      deleteFn={deleteCategory}
    />
  );
}

"use client";

import Link from "next/link";
import FormDialog from "./FormDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

// Add/edit dialog with a name, optional extra fields (children) and a select
// that links the record to a parent (e.g. table -> seating area).
// `crud` comes from useResourceCrud; `parentKey` is the form field the select sets.
export default function LinkedResourceForm({
  crud, itemLabel, parentKey, parentLabel, parentHref, parents, onSubmit, children,
}) {
  const { form, setForm, isEditing } = crud;
  const hasNoParents = parents.isSuccess && parents.data.length === 0;

  return (
    <FormDialog
      open={crud.formOpen}
      onOpenChange={crud.setFormOpen}
      title={`${isEditing ? "Edit" : "Add"} ${itemLabel}`}
      submitLabel={isEditing ? "Save" : "Add"}
      pending={crud.save.isPending}
      onSubmit={onSubmit}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      {children}
      <div className="space-y-2">
        <Label htmlFor="parent">{parentLabel}</Label>
        <Select
          value={form[parentKey]}
          onValueChange={(v) => setForm({ ...form, [parentKey]: v })}
          disabled={!parents.data?.length}
        >
          <SelectTrigger id="parent" className="w-full">
            <SelectValue placeholder={`Select ${parentLabel.toLowerCase()}`} />
          </SelectTrigger>
          <SelectContent>
            {(parents.data ?? []).map((row) => (
              <SelectItem key={row.id} value={String(row.id)}>{row.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {parents.error ? (
          <p className="text-destructive">Couldn&apos;t load this list. Close and try again.</p>
        ) : null}
        {hasNoParents ? (
          <p className="text-muted-foreground">
            None yet.{" "}
            <Link href={parentHref} className="text-primary underline underline-offset-4">
              Add a {parentLabel.toLowerCase()} first
            </Link>
          </p>
        ) : null}
      </div>
    </FormDialog>
  );
}

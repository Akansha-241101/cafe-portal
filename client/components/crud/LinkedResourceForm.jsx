"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

// Form card with a name input, optional extra fields (children) and a select
// that links the record to a parent (e.g. table -> seating area).
export default function LinkedResourceForm({
  formId,
  nameLabel,
  nameValue,
  onNameChange,
  selectLabel,
  selectPlaceholder,
  selectValue,
  onSelectChange,
  options,
  editing,
  onCancel,
  pending,
  children,
}) {
  return (
    <Card className="max-w-2xl">
      <CardContent className="grid gap-3 pt-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${formId}-name`}>{nameLabel}</Label>
          <Input
            id={`${formId}-name`}
            form={formId}
            value={nameValue}
            onChange={onNameChange}
          />
        </div>
        {children}
        <div className="space-y-2">
          <Label htmlFor={`${formId}-select`}>{selectLabel}</Label>
          <Select value={selectValue} onValueChange={onSelectChange}>
            <SelectTrigger id={`${formId}-select`} className="w-full">
              <SelectValue placeholder={selectPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.id} value={String(opt.id)}>
                  {opt.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end gap-2 sm:col-span-2">
          <Button type="submit" form={formId} disabled={pending}>
            {editing ? "Update" : "Add"}
          </Button>
          {editing ? (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormField from "./FormField";

// Picks a parent record by id. `list` is the query that loads the options,
// `emptyLink` ({ href, label }) is shown when there are none yet.
export default function SelectField({
  id,
  label,
  placeholder,
  list,
  emptyLink,
  value,
  onChange,
  error,
}) {
  const message = list.error ? "Couldn't load the options." : error;

  return (
    <FormField id={id} label={label} error={message}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          className="w-full data-[size=default]:h-9"
          aria-invalid={Boolean(message)}
          aria-describedby={message ? `${id}-error` : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {list.data?.map((row) => (
            <SelectItem key={row.id} value={String(row.id)}>
              {row.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {list.data?.length === 0 ? (
        <Link href={emptyLink.href} className="text-primary underline">
          {emptyLink.label}
        </Link>
      ) : null}
    </FormField>
  );
}

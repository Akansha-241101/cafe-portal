import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Rows with a name, one detail and edit/delete buttons.
// `getDetail(row)` returns the text on the right, such as a price or a count.
export default function RecordList({ rows, getDetail, onEdit, onDelete }) {
  return (
    <ul className="divide-y overflow-hidden rounded-xl border bg-card text-sm">
      {rows.map((row) => (
        <li
          key={row.id}
          className="flex min-h-14 items-center gap-3 py-1.5 pr-2 pl-4"
        >
          <span className="min-w-0 flex-1 font-medium break-words">
            {row.name}
          </span>
          <span className="shrink-0 text-muted-foreground tabular-nums">
            {getDetail(row)}
          </span>
          <span className="flex shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              aria-label={`Edit ${row.name}`}
              onClick={() => onEdit(row)}
            >
              <Pencil aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              aria-label={`Delete ${row.name}`}
              onClick={() => onDelete(row)}
            >
              <Trash2 aria-hidden="true" />
            </Button>
          </span>
        </li>
      ))}
    </ul>
  );
}

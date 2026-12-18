import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecordRow({ name, detail, onEdit, onDelete }) {
  return (
    <li className="flex min-h-14 items-center gap-3 py-1.5 pr-2 pl-4">
      <span className="min-w-0 flex-1 font-medium break-words">{name}</span>
      <span className="shrink-0 text-muted-foreground tabular-nums">
        {detail}
      </span>
      <span className="flex shrink-0">
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={`Edit ${name}`}
          onClick={onEdit}
        >
          <Pencil aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={`Delete ${name}`}
          onClick={onDelete}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </span>
    </li>
  );
}

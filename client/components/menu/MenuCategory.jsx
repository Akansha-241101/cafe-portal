import { Plus } from "lucide-react";
import RecordList from "@/components/shared/RecordList";
import RecordRow from "@/components/shared/RecordRow";
import Section from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/utils/formatPrice";

export default function MenuCategory({ name, items, onAdd, onEdit, onDelete }) {
  return (
    <Section
      title={name}
      detail={String(items.length)}
      action={
        <Button
          type="button"
          variant="ghost"
          size="lg"
          aria-label={`Add to ${name}`}
          onClick={onAdd}
        >
          <Plus aria-hidden="true" /> Add
        </Button>
      }
    >
      <RecordList>
        {items.map((item) => (
          <RecordRow
            key={item.id}
            name={item.name}
            detail={formatPrice(item.price)}
            onEdit={() => onEdit(item)}
            onDelete={() => onDelete(item)}
          />
        ))}
      </RecordList>
    </Section>
  );
}

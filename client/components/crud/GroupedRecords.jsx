import { Plus } from "lucide-react";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import RecordList from "./RecordList";

// Records under a heading per parent, each with its own "Add" button.
// `groupKey` is the field holding the parent's name; other props are passed
// on to RecordList.
export default function GroupedRecords({ rows, groupKey, onAdd, ...listProps }) {
  const groups = Object.entries(Object.groupBy(rows, (row) => row[groupKey]));

  return groups.map(([name, groupRows]) => (
    <Section
      key={name}
      title={name}
      detail={String(groupRows.length)}
      action={
        <Button
          type="button"
          variant="ghost"
          size="lg"
          aria-label={`Add to ${name}`}
          onClick={() => onAdd(groupRows[0])}
        >
          <Plus aria-hidden="true" /> Add
        </Button>
      }
    >
      <RecordList rows={groupRows} {...listProps} />
    </Section>
  ));
}

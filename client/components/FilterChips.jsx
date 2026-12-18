import { Button } from "@/components/ui/button";

// Row of filter buttons where one is always selected. Scrolls sideways on
// small screens. `options`: [{ value, label, count? }]
export default function FilterChips({ label, options, value, onChange }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:-mx-1 sm:flex-wrap sm:px-1"
    >
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          size="lg"
          variant={option.value === value ? "default" : "outline"}
          className="rounded-full px-4"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
          {option.count === undefined ? null : (
            <span className="tabular-nums opacity-70">{option.count}</span>
          )}
        </Button>
      ))}
    </div>
  );
}

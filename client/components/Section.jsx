import HeadingText from "@/components/HeadingText";

// Titled block inside a page. `detail` is short text beside the title,
// `action` an optional button on the right.
export default function Section({ title, detail, action, children }) {
  return (
    <section aria-label={title} className="space-y-3">
      <div className="flex min-h-9 items-center gap-3">
        <h2 className="font-heading text-lg">
          <HeadingText>{title}</HeadingText>
        </h2>
        {detail ? (
          <p className="text-sm text-muted-foreground">{detail}</p>
        ) : null}
        {action ? <div className="ml-auto">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

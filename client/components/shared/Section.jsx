import HeadingText from "@/components/shared/HeadingText";

export default function Section({ title, detail, action, children }) {
  return (
    <section aria-label={title} className="space-y-3">
      <div className="flex min-h-9 items-center gap-3">
        <h2 className="font-heading text-lg">
          <HeadingText>{title}</HeadingText>
        </h2>
        {detail && (
          <p className="text-sm text-muted-foreground">{detail}</p>
        )}
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  );
}

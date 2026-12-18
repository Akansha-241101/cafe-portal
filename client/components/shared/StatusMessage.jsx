// `text` and `action` (a link or button) are optional.
export default function StatusMessage({ icon: Icon, title, text, action }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center"
    >
      <Icon className="size-8 text-muted-foreground" aria-hidden="true" />
      <div className="max-w-sm space-y-1">
        <p className="font-medium">{title}</p>
        {text && <p className="text-sm text-muted-foreground">{text}</p>}
      </div>
      {action}
    </div>
  );
}

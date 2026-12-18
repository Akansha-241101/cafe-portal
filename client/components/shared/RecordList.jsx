export default function RecordList({ children }) {
  return (
    <ul className="divide-y overflow-hidden rounded-xl border bg-card text-sm">
      {children}
    </ul>
  );
}

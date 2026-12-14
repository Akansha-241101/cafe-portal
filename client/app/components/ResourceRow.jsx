export default function ResourceRow({ label, onEdit, onDelete }) {
  return (
    <li className="flex items-center justify-between rounded border border-gray-200 px-3 py-2">
      <span>{label}</span>
      <span className="flex gap-2">
        <button type="button" className="text-blue-700" onClick={onEdit}>
          Edit
        </button>
        <button type="button" className="text-red-600" onClick={onDelete}>
          Delete
        </button>
      </span>
    </li>
  );
}

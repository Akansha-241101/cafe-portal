"use client";

type BulkDeleteButtonProps = {
  count: number;
  onClick: () => void;
};

export default function BulkDeleteButton({
  count,
  onClick,
}: BulkDeleteButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-sm bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition mt-2"
    >
      Delete Selected ({count})
    </button>
  );
}

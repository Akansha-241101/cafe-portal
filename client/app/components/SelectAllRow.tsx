"use client";

type SelectAllRowProps = {
  checked: boolean;
  onChange: () => void;
};

export default function SelectAllRow({ checked, onChange }: SelectAllRowProps) {
  return (
    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
      />
      <span className="text-sm font-medium text-gray-700">Select All</span>
    </div>
  );
}
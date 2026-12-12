"use client";

type FormActionsProps = {
  isEditing: boolean;
  onCancel: () => void;
  disabled?: boolean;
};

export default function FormActions({ isEditing, onCancel, disabled }: FormActionsProps) {
  return (
    <div className="flex gap-2">
      {isEditing ? (
        <>
          <button
            type="submit"
            disabled={disabled}
            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer"
          >
            Update Contact
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 transition cursor-pointer"
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          type="submit"
          disabled={disabled}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-50 cursor-pointer"
        >
          Add Contact
        </button>
      )}
    </div>
  );
}
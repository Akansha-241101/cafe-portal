"use client";

import type { Contact } from "../types";

type ContactItemProps = {
  contact: Contact;
  isSelected: boolean;
  onSelect: (id: number) => void;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
};

export default function ContactItem({
  contact,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: ContactItemProps) {
  return (
    <li className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(contact.id)}
          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
        />
        <div>
          <p className="font-medium text-gray-800">{contact.name}</p>
          <p className="text-sm text-gray-600">{contact.number}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(contact)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(contact.id)}
          className="text-red-600 hover:text-red-800 text-sm font-medium cursor-pointer"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

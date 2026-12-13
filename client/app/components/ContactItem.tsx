"use client";

import type { Contact } from "../../types";

type ContactItemProps = {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
};

export default function ContactItem({
  contact,
  onEdit,
  onDelete,
}: ContactItemProps) {
  return (
    <li className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
      <div className="flex items-center gap-3">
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

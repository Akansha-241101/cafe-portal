"use client";

import ContactItem from "./ContactItem";
import SelectAllRow from "./SelectAllRow";
import BulkDeleteButton from "./BulkDeleteButton";
import type { Contact } from "../types";

type ContactListProps = {
  contacts: Contact[];
  selectedIds: Set<number>;
  onSelect: (id: number) => void;
  onSelectAll: () => void;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
  onDeleteSelected: () => void;
};

export default function ContactList({
  contacts,
  selectedIds,
  onSelect,
  onSelectAll,
  onEdit,
  onDelete,
  onDeleteSelected,
}: ContactListProps) {
  if (contacts.length === 0) {
    return (
      <p className="text-center text-gray-500 py-4">
        No contacts yet. Add your first contact!
      </p>
    );
  }

  const allSelected =
    selectedIds.size === contacts.length && contacts.length > 0;
  const someSelected = selectedIds.size > 0;

  return (
    <div className="space-y-2">
      <SelectAllRow checked={allSelected} onChange={onSelectAll} />
      <ul className="space-y-2">
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            isSelected={selectedIds.has(contact.id)}
            onSelect={onSelect}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
      {someSelected && (
        <BulkDeleteButton count={selectedIds.size} onClick={onDeleteSelected} />
      )}
    </div>
  );
}

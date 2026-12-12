"use client";

import { useState, useRef } from "react";
import { useContacts } from "./useContacts";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import MessageToast from "./components/MessageToast";
import type { Contact } from "./types";

export default function Home() {
  const {
    contacts,
    message,
    create,
    edit,
    remove,
    removeSelected,
    clearMessage,
  } = useContacts();
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const formRef = useRef<HTMLDivElement>(null);

  const handleEdit = (c: Contact) => {
    setEditingContact(c);
    clearMessage();
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditingContact(null);
    clearMessage();
  };
  const handleSelect = (id: number) =>
    setSelectedIds((p) => {
      const n = new Set(p);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const handleSelectAll = () =>
    setSelectedIds(
      selectedIds.size === contacts.length
        ? new Set()
        : new Set(contacts.map((c) => c.id)),
    );
  const handleDelete = async (id: number) => {
    await remove(id);
    setSelectedIds((p) => {
      const n = new Set(p);
      n.delete(id);
      return n;
    });
  };
  const handleDeleteSelected = async () => {
    await removeSelected(selectedIds);
    setSelectedIds(new Set());
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Contacts Manager
        </h1>
        <MessageToast message={message} />
        <div ref={formRef}>
          <ContactForm
            key={editingContact?.id ?? "new"}
            editingContact={editingContact}
            onAdd={create}
            onUpdate={(n, num) => {
              edit(editingContact!.id, n, num);
              setEditingContact(null);
            }}
            onCancel={handleCancel}
          />
        </div>
        <hr className="my-4 border-gray-200" />
        <ContactList
          contacts={contacts}
          selectedIds={selectedIds}
          onSelect={handleSelect}
          onSelectAll={handleSelectAll}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onDeleteSelected={handleDeleteSelected}
        />
      </div>
    </div>
  );
}

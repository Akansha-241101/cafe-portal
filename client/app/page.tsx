"use client";

import { useEffect, useState } from "react";
import {
  fetchContacts,
  addContact,
  updateContact,
  deleteContact,
} from "./api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import type { Contact } from "../types";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editingContact, setEditingContact] = useState<Contact | null>(
    null,
  );

  useEffect(() => {
    fetchContacts().then(setContacts);
  }, []);

  const handleAdd = async (name: string, number: string) => {
    const c = await addContact(name, number);
    setContacts((p) => [...p, c]);
  };

  const handleUpdate = async (id: number, name: string, number: string) => {
    const c = await updateContact(id, name, number);
    setContacts((p) => p.map((x) => (x.id === c.id ? c : x)));
    setEditingContact(null);
  };

  const handleSubmit = async (name: string, number: string) => {
    if (editingContact) {
      return handleUpdate(editingContact.id, name, number);
    }
    return handleAdd(name, number);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
  };

  const handleDelete = async (id: number) => {
    await deleteContact(id);
    setContacts((p) => p.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Contacts Manager
        </h1>
        <ContactForm
          key={editingContact?.id ?? "new"}
          editingContact={editingContact}
          onSubmit={handleSubmit}
        />
        <hr className="my-4 border-gray-200" />
        <ContactList
          contacts={contacts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

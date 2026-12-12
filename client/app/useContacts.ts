"use client";

import { useState, useEffect } from "react";
import {
  fetchContacts,
  addContact,
  updateContact,
  deleteContact,
  deleteContacts,
} from "./api";
import type { Contact, Message } from "./types";

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const load = async () => {
    try {
      const data = await fetchContacts();
      setContacts(data.sort((a, b) => a.name.localeCompare(b.name)));
    } catch {
      setMessage({ type: "error", text: "Failed to load contacts" });
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, []);

  const validate = (name: string, number: string) => {
    if (!name.trim() || !number.trim()) {
      setMessage({ type: "error", text: "Name and number are required" });
      return false;
    }
    return true;
  };

  const create = async (name: string, number: string) => {
    if (!validate(name, number)) return;
    try {
      const c = await addContact(name, number);
      setContacts((p) => [c, ...p]);
      setMessage({ type: "success", text: "Contact added" });
    } catch {
      setMessage({ type: "error", text: "Failed to add contact" });
    }
  };

  const edit = async (id: number, name: string, number: string) => {
    if (!validate(name, number)) return;
    try {
      await updateContact(id, name, number);
      setMessage({ type: "success", text: "Contact updated" });
      load();
    } catch {
      setMessage({ type: "error", text: "Failed to update contact" });
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this contact?")) return;
    try {
      await deleteContact(id);
      setMessage({ type: "success", text: "Contact deleted" });
      load();
    } catch {
      setMessage({ type: "error", text: "Failed to delete contact" });
    }
  };

  const removeSelected = async (selectedIds: Set<number>) => {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} selected contact(s)?`)) return;
    try {
      await deleteContacts(Array.from(selectedIds));
      setMessage({
        type: "success",
        text: `${selectedIds.size} contact(s) deleted`,
      });
      load();
    } catch {
      setMessage({ type: "error", text: "Failed to delete selected contacts" });
    }
  };

  return {
    contacts,
    message,
    create,
    edit,
    remove,
    removeSelected,
    clearMessage: () => setMessage(null),
  };
}

"use client";

import { useState, FormEvent } from "react";
import InputField from "./InputField";
import FormActions from "./FormActions";
import type { Contact } from "../types";

type ContactFormProps = {
  editingContact: Contact | null;
  onAdd: (name: string, number: string) => void;
  onUpdate: (name: string, number: string) => void;
  onCancel: () => void;
};

export default function ContactForm({
  editingContact,
  onAdd,
  onUpdate,
  onCancel,
}: ContactFormProps) {
  const [name, setName] = useState(editingContact?.name ?? "");
  const [number, setNumber] = useState(editingContact?.number ?? "");

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNumber(e.target.value.replace(/\D/g, ""));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !number.trim()) return;
    if (editingContact) onUpdate(name.trim(), number.trim());
    else onAdd(name.trim(), number.trim());
    setName("");
    setNumber("");
  };

  const disabled = !name.trim() || !number.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <InputField
        label="Name"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <InputField
        label="Phone Number"
        id="number"
        value={number}
        onChange={handleNumberChange}
        placeholder="Enter phone number"
      />
      <FormActions
        isEditing={!!editingContact}
        onCancel={onCancel}
        disabled={disabled}
      />
    </form>
  );
}

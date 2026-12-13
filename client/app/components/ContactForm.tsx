"use client";

import { useState, FormEvent } from "react";
import type { Contact } from "../../types";

type ContactFormProps = {
  editingContact: Contact | null;
  onSubmit: (name: string, number: string) => void;
};

export default function ContactForm({
  editingContact,
  onSubmit,
}: ContactFormProps) {
  const [name, setName] = useState(editingContact?.name ?? "");
  const [number, setNumber] = useState(editingContact?.number ?? "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !number.trim()) return;
    onSubmit(name.trim(), number.trim());
    setName("");
    setNumber("");
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNumber(e.target.value.replace(/\D/g, ""));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
      </div>
      <div>
        <label htmlFor="number" className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number
        </label>
        <input
          id="number"
          value={number}
          onChange={handleNumberChange}
          placeholder="Enter phone number"
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
      </div>
      <button
        type="submit"
        disabled={!name.trim() || !number.trim()}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-50 cursor-pointer"
      >
        {editingContact ? "Update Contact" : "Add Contact"}
      </button>
    </form>
  );
}

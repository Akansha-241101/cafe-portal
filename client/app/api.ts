import type { Contact } from "./types";

const API_URL = "http://localhost:4000/contacts";

export async function fetchContacts(): Promise<Contact[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch contacts");
  return res.json();
}

export async function addContact(
  name: string,
  number: string,
): Promise<Contact> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, number }),
  });
  if (!res.ok) throw new Error("Failed to add contact");
  return res.json();
}

export async function updateContact(
  id: number,
  name: string,
  number: string,
): Promise<Contact> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, number }),
  });
  if (!res.ok) throw new Error("Failed to update contact");
  return res.json();
}

export async function deleteContact(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete contact");
}

export async function deleteContacts(ids: number[]): Promise<void> {
  await Promise.all(
    ids.map((id) => fetch(`${API_URL}/${id}`, { method: "DELETE" })),
  );
}

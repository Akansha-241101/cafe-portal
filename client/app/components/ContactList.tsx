import ContactItem from "./ContactItem";
import type { Contact } from "../../types";

type ContactListProps = {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
};

export default function ContactList({
  contacts,
  onEdit,
  onDelete,
}: ContactListProps) {
  if (contacts.length === 0) {
    return (
      <p className="text-center text-gray-500 py-4">
        No contacts yet. Add your first contact!
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <ul className="space-y-2">
        {contacts.map((contact) => {
          return (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          );
        })}
      </ul>
    </div>
  );
}

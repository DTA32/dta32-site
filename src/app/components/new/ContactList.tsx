import ContactItem from "./ContactItem";
import { Contact } from "@/app/types/api";
import { use } from "react";
import { apiGet } from "@/lib/api";

function fetchContactList() {
    return apiGet<Contact[]>("/v3/contacts");
}

const promise = fetchContactList();

export default function ContactList() {
    const contacts = use(promise);
    // NOTE: temporary error handling
    if (contacts.length === 0) return <div className="text-2xl text-center">Whoops, contacts data not found</div>;
    return (
        <div className="flex flex-wrap max-w-xl justify-center gap-12">
            {contacts.map((contact) => {
                return <ContactItem key={contact.id} contact={contact} />;
            })}
        </div>
    );
}

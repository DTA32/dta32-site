"use client";
import { apiGet } from "@/lib/api";
import AsyncWidget from "../AsyncWidget";
import ContactError from "./ContactError";
import ContactItem from "./ContactItem";
import ContactSkeleton from "./ContactSkeleton";
import { Contact } from "./types";

const fetchContacts = () => apiGet<Contact[]>("/v3/contacts");

export default function ContactList() {
    return (
        <AsyncWidget
            load={fetchContacts}
            skeleton={<ContactSkeleton />}
            error={(retry) => <ContactError onRetry={retry} />}
        >
            {(contacts) =>
                contacts.length === 0 ? (
                    <p className="text-2xl text-center">No contacts to show yet</p>
                ) : (
                    <div className="flex flex-wrap max-w-xl justify-center gap-12">
                        {contacts.map((contact) => (
                            <ContactItem key={contact.id} contact={contact} />
                        ))}
                    </div>
                )
            }
        </AsyncWidget>
    );
}

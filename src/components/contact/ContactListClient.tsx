"use client";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchContacts, isImage } from "./api";
import ContactItem from "./ContactItem";
import ContactError from "./error";
import ContactSkeleton from "./skeleton";
import { ContactWithBrand } from "./types";

export default function ContactListClient({ initial }: { initial?: ContactWithBrand[] }) {
    const load = useCallback(async (): Promise<ContactWithBrand[]> => {
        const contacts = await fetchContacts();
        // Reuse the icons the server sent; only download the whole pack for one it didn't.
        const known = new Map(initial?.map((contact) => [contact.icon, contact.brand]));
        if (contacts.every(({ icon }) => isImage(icon) || known.has(icon))) {
            return contacts.map((contact) => ({ ...contact, brand: known.get(contact.icon) }));
        }
        return (await import("./brands")).withBrands(contacts);
    }, [initial]);

    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<ContactSkeleton />}
            error={(retry) => <ContactError onRetry={retry} />}
        >
            {(contacts) =>
                contacts.length === 0 ? (
                    <p className="text-2xl text-center">No contacts to show yet</p>
                ) : (
                    <ul role="list" className="flex flex-wrap max-w-xl justify-center gap-12">
                        {contacts.map((contact) => (
                            <li key={contact.id}>
                                <ContactItem contact={contact} />
                            </li>
                        ))}
                    </ul>
                )
            }
        </AsyncWidget>
    );
}

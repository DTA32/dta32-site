"use client";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchContacts, isImage } from "./api";
import ContactItem from "./ContactItem";
import ContactError from "./error";
import ContactSkeleton from "./skeleton";
import { Brands, Contact } from "./types";

type ContactData = { contacts: Contact[]; brands: Brands };
type ContactListClientProps = {
    initial?: Contact[];
    /** The icons the server looked up. */
    brands: Brands;
};

export default function ContactListClient({ initial, brands }: ContactListClientProps) {
    const load = useCallback(async (): Promise<ContactData> => {
        const contacts = await fetchContacts();
        // Only download the whole icon pack for one the server didn't send.
        const known = contacts.every(({ icon }) => isImage(icon) || icon in brands);
        return { contacts, brands: known ? brands : (await import("./brands")).brandsOf(contacts) };
    }, [brands]);

    return (
        <AsyncWidget
            initial={initial && { contacts: initial, brands }}
            load={load}
            skeleton={<ContactSkeleton />}
            error={(retry) => <ContactError onRetry={retry} />}
        >
            {({ contacts, brands }) =>
                contacts.length === 0 ? (
                    <p className="text-2xl text-center">No contacts to show yet</p>
                ) : (
                    <ul role="list" className="flex flex-wrap max-w-2xl justify-center gap-x-[19px] gap-y-6 md:gap-12">
                        {contacts.map((contact) => (
                            <li key={contact.id}>
                                <ContactItem contact={contact} brand={brands[contact.icon]} />
                            </li>
                        ))}
                    </ul>
                )
            }
        </AsyncWidget>
    );
}

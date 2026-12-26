import { cached, prerenderData } from "@/lib/prerender";
import { fetchContacts } from "./api";
import { brandsOf } from "./brands";
import ContactListClient from "./ContactListClient";

export default async function ContactList({ lazy }: { lazy: boolean }) {
    const contacts = await prerenderData(() => fetchContacts(cached));
    const brands = brandsOf(contacts ?? []);
    // Lazy still gets the icons: they're tiny, and without them the browser would need the whole pack.
    return <ContactListClient initial={lazy ? undefined : contacts} brands={brands} />;
}

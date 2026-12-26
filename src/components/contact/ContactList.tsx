import { cached, prerenderData } from "@/lib/prerender";
import { fetchContacts } from "./api";
import { withBrands } from "./brands";
import ContactListClient from "./ContactListClient";

export default async function ContactList() {
    return <ContactListClient initial={await prerenderData(async () => withBrands(await fetchContacts(cached)))} />;
}

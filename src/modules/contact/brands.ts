import { findIconDefinition, IconName, library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { isImage } from "./api";
import { Contact, ContactWithBrand } from "./types";

library.add(fab);

/** Looks up each contact's icon. This pulls in every brand icon (~200 KB), so client code must import it lazily. */
export function withBrands(contacts: Contact[]): ContactWithBrand[] {
    return contacts.map((contact) =>
        isImage(contact.icon)
            ? contact
            : { ...contact, brand: findIconDefinition({ prefix: "fab", iconName: contact.icon as IconName }) },
    );
}

import { findIconDefinition, IconName, library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { isImage } from "./api";
import { Brands, Contact } from "./types";

library.add(fab);

/** Looks up the icons these contacts use. This pulls in every brand icon (~500 KB), so client code must import it lazily. */
export function brandsOf(contacts: Contact[]): Brands {
    return Object.fromEntries(
        contacts
            .filter(({ icon }) => !isImage(icon))
            // null: Font Awesome has no such icon, so there's no point looking again.
            .map(({ icon }) => [icon, findIconDefinition({ prefix: "fab", iconName: icon as IconName }) ?? null]),
    );
}

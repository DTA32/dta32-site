import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export interface Contact {
    id: string;
    active: boolean;
    icon: string;
    link: string;
    platform: string;
    username: string;
}

export interface ContactWithBrand extends Contact {
    /** The Font Awesome icon, when `icon` is a brand name instead of an image. */
    brand?: IconDefinition;
}

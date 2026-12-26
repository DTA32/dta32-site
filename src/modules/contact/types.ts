import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export interface Contact {
    id: string;
    active: boolean;
    icon: string;
    link: string;
    platform: string;
    username: string;
}

/** Font Awesome icons by the name contacts use for them. */
export type Brands = Record<string, IconDefinition | null>;

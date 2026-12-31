import { faDev } from "@fortawesome/free-brands-svg-icons/faDev";
import { faMedium } from "@fortawesome/free-brands-svg-icons/faMedium";
import { Source } from "./types";

/** The platforms whose posts also have a page here. */
export const sources: Partial<Record<Source, { name: string; icon: typeof faDev }>> = {
    medium: { name: "Medium", icon: faMedium },
    devto: { name: "DEV", icon: faDev },
};

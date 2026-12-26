import { apiGet } from "@/lib/api";
import { Contact } from "./types";

export const fetchContacts = (init: RequestInit = { cache: "no-store" }) => apiGet<Contact[]>("/v3/contacts", init);

export const isImage = (icon: string) => icon.startsWith("data:image");

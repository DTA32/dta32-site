import { apiGet } from "@/lib/api";
import { Preview } from "./types";

export const fetchArticles = (init: RequestInit = { cache: "no-store" }) => apiGet<Preview[]>("/v3/blog", init);

export const fetchQuotes = (init?: RequestInit) => apiGet<string[]>("/v3/quotes", init);

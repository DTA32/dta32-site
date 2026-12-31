import { ApiError, apiGet } from "@/lib/api";
import { Book, Preview } from "./types";

const fresh: RequestInit = { cache: "no-store" };

/** Posts of one category, or everything, tweets included, without one. */
export function fetchArticles(category?: string, limit = 8, init: RequestInit = fresh) {
    const query = new URLSearchParams({ limit: String(limit) });
    if (category) query.set("category", category);
    // Tweets have to be asked for.
    else query.set("source", "site,medium,devto,twitter");
    return apiGet<Preview[]>(`/v3/blog?${query}`, init);
}

export const fetchCategories = (init?: RequestInit) => apiGet<string[]>("/v3/blog/categories", init);

/** Empty for a category without a description. */
export async function fetchCategoryDescription(category: string, init?: RequestInit) {
    try {
        return await apiGet<string>(`/v3/blog/categories/${categorySlug(category)}`, init);
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) return "";
        throw error;
    }
}

export const fetchBooks = (init: RequestInit = fresh) => apiGet<Book[]>("/v3/books", init);

export const fetchQuotes = (init?: RequestInit) => apiGet<string[]>("/v3/quotes", init);

/** "Random Story" -> "random-story", as in the URL. */
export const categorySlug = (category: string) => encodeURIComponent(category.toLowerCase().replace(/\s+/g, "-"));

export const categoryPath = (category: string) => `/blog/tags/${categorySlug(category)}`;

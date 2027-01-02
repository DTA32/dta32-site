import { ApiError, apiGet } from "@/lib/api";
import { ArticlesPage, Book, Source } from "./types";

const fresh: RequestInit = { cache: "no-store" };

/** How many posts fit on a page, and in the row on the home page. */
export const PAGE_SIZE = 8;

type ArticlesQuery = {
    category?: string;
    source?: Source;
    page?: number;
    limit?: number;
    /** Only the latest few tweets, so they don't push out everything else. */
    preview?: boolean;
};

/** Newest first, from everywhere without a source. */
export function fetchArticles(
    { category, source, page = 1, limit = PAGE_SIZE, preview = false }: ArticlesQuery,
    init: RequestInit = fresh,
) {
    const query = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (category) query.set("category", category);
    if (source) query.set("source", source);
    if (preview) query.set("preview", "true");
    return apiGet<ArticlesPage>(`/v3/blog?${query}`, init);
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

/** A page of all posts, or of one category. */
export const postsPath = (page: number, category?: string) =>
    (category ? categoryPath(category) : "/blog") + (page === 1 ? "" : `?page=${page}`);

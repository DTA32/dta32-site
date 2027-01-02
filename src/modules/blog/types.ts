export type Source = "site" | "medium" | "devto" | "twitter";

export interface Preview {
    /** Null for tweets: they have no page here. */
    slug: string | null;
    image: string;
    category: string;
    title: string;
    /** The first 200 characters, as markdown. For a tweet, all of it. */
    description: string;
    date_created: string;
    source: Source;
    /** Where the original is. Empty for posts written here. */
    source_url: string;
}

export interface ArticlesPage {
    /** On all pages together. */
    total: number;
    items: Preview[];
}

export interface Book {
    id: string;
    title: string;
    author: string;
    /** Empty when there's no cover. */
    cover: string;
    shelf: "currently-reading" | "read" | "to-read";
    rating: number | null;
    review: string;
    url: string;
}

export interface Movie {
    id: string;
    title: string;
    year: number | null;
    /** Empty when there's no poster. */
    poster: string;
    /** Null for films only marked as watched. */
    watched_on: string | null;
    /** 0.5 to 5 in halves. */
    rating: number | null;
    review: string;
    has_spoilers: boolean;
    rewatch: boolean;
    url: string;
}

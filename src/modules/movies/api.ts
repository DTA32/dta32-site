import { apiGet } from "@/lib/api";
import { Movie } from "./types";

/** Latest watched first, films without a date last. */
export const fetchMovies = (page: number, limit: number, init: RequestInit = { cache: "no-store" }) =>
    apiGet<Movie[]>(`/v3/movies?page=${page}&limit=${limit}`, init);

/** On the home page: two rows of tickets. */
export const RECENT = 4;
/** The most the API returns at once. */
export const PAGE_SIZE = 50;

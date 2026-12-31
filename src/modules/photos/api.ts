import { apiGet } from "@/lib/api";
import { Photo } from "./types";

/** Even, so both lines get as many photos. */
export const PAGE_SIZE = 20;

export const fetchPhotos = (page: number, init: RequestInit = { cache: "no-store" }) =>
    apiGet<Photo[]>(`/v3/photos?page=${page}&limit=${PAGE_SIZE}`, init);

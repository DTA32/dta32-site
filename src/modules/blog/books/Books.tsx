import { cached, prerenderData } from "@/lib/prerender";
import { fetchBooks } from "../api";
import BooksClient from "./BooksClient";

export default async function Books() {
    return <BooksClient initial={await prerenderData(() => fetchBooks(cached))} />;
}

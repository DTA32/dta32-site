import { cached, prerenderData } from "@/lib/prerender";
import { fetchBooks } from "../api";
import BookshelfClient from "./BookshelfClient";

export default async function Bookshelf() {
    return <BookshelfClient initial={await prerenderData(() => fetchBooks(cached))} />;
}

"use client";
import AsyncWidget from "@/components/AsyncWidget";
import WidgetError from "@/components/WidgetError";
import { fetchBooks } from "../api";
import { Book } from "../types";
import BookshelfFrame from "./BookshelfFrame";
import BookshelfSkeleton from "./skeleton";
import Shelf from "./Shelf";

const load = () => fetchBooks();

export default function BookshelfClient({ initial }: { initial?: Book[] }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<BookshelfSkeleton />}
            error={(retry) => (
                <BookshelfFrame>
                    <WidgetError message="Couldn't load my books" onRetry={retry} />
                </BookshelfFrame>
            )}
        >
            {(books) => (
                <BookshelfFrame>
                    {books.length === 0 ? <p className="py-8 text-center">No books yet</p> : <Shelf books={books} />}
                </BookshelfFrame>
            )}
        </AsyncWidget>
    );
}

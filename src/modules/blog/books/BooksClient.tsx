"use client";
import AsyncWidget from "@/components/AsyncWidget";
import WidgetError from "@/components/WidgetError";
import { fetchBooks } from "../api";
import { Book } from "../types";
import BooksFrame from "./BooksFrame";
import BooksSkeleton from "./skeleton";
import Shelf from "./Shelf";

const load = () => fetchBooks();

export default function BooksClient({ initial }: { initial?: Book[] }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<BooksSkeleton />}
            error={(retry) => (
                <BooksFrame>
                    <WidgetError message="Couldn't load my books" onRetry={retry} />
                </BooksFrame>
            )}
        >
            {(books) => (
                <BooksFrame>
                    {books.length === 0 ? <p className="py-8 text-center">No books yet</p> : <Shelf books={books} />}
                </BooksFrame>
            )}
        </AsyncWidget>
    );
}

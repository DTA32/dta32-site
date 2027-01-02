import Image from "next/image";
import Stars from "@/components/Stars";
import { Book } from "../types";
import Board from "./Board";
import Plant from "./Plant";

const labels = { "currently-reading": "Reading now", "to-read": "To read" };

// More than this fill the shelf on their own.
const ROOM_FOR_PLANT = 7;

export default function Shelf({ books }: { books: Book[] }) {
    return (
        <Board>
            {books.map((book) => (
                <li key={book.id}>
                    <a
                        href={book.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${book.title} by ${book.author}`}
                        title={book.title}
                        className="block"
                    >
                        <Cover book={book} />
                    </a>
                    <div className="mt-6 flex h-5 items-center justify-center text-sm">
                        {book.shelf !== "read"
                            ? labels[book.shelf]
                            : book.rating !== null && (
                                  <Stars rating={book.rating} className="text-amber-700 dark:text-amber-400" />
                              )}
                    </div>
                </li>
            ))}
            {books.length <= ROOM_FOR_PLANT && (
                <li aria-hidden className="ml-auto mt-5 pl-6 pr-4 md:mt-[50px]">
                    <Plant />
                </li>
            )}
        </Board>
    );
}

function Cover({ book }: { book: Book }) {
    const shape = "h-[150px] md:h-[180px] rounded-sm shadow-[3px_2px_8px_rgb(0_0_0/0.4)]";
    if (book.cover)
        // Books differ in width, so only the height is fixed.
        return <Image src={book.cover} alt="" width={120} height={180} className={`${shape} w-auto max-w-40 object-cover`} />;
    return (
        <span className={`${shape} flex w-[100px] flex-col justify-between bg-[#7a4a2e] p-2.5 text-[#f7ead2] md:w-[120px]`}>
            <span className="line-clamp-4 text-sm font-semibold">{book.title}</span>
            <span className="line-clamp-2 text-xs">{book.author}</span>
        </span>
    );
}

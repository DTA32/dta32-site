import Board from "./Board";
import BooksFrame from "./BooksFrame";

export default function BooksSkeleton() {
    return (
        <BooksFrame>
            <div role="status" aria-label="Loading books">
                <Board>
                    {Array.from({ length: 5 }, (_, i) => (
                        <li key={i} className="animate-pulse">
                            <div className="h-[150px] w-[100px] rounded-sm bg-gray-400 dark:bg-border md:h-[180px] md:w-[120px]" />
                            <div className="mx-auto mt-6 h-5 w-20 rounded bg-gray-300 dark:bg-border" />
                        </li>
                    ))}
                </Board>
            </div>
        </BooksFrame>
    );
}

import { PAGE_SIZE } from "./api";
import { CardsLayout, itemOf, layouts } from "./BlogCards";

export default function BlogSkeleton({ layout }: { layout: CardsLayout }) {
    return (
        <div role="status" aria-label="Loading blog posts" data-graffiti-avoid className={layouts[layout]}>
            {Array.from({ length: layout === "grid" ? PAGE_SIZE : 4 }, (_, i) => (
                <div key={i} className={`${itemOf[layout]} rounded-md flex-col bg-card dark:ring-1 dark:ring-border`}>
                    <div className="h-44 w-full bg-gray-500 rounded-t-md" />
                    <div className="p-4 flex flex-col gap-3 animate-pulse">
                        <div className="w-16 h-6 rounded bg-gray-300 dark:bg-border" />
                        <div className="w-40 h-7 rounded bg-gray-300 dark:bg-border" />
                        <div className="flex flex-col">
                            {Array.from({ length: 5 }, (_, line) => (
                                <div key={line} className="w-full last:w-2/3 h-4 my-1 rounded bg-gray-300 dark:bg-border" />
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

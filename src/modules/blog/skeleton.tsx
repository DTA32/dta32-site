export default function BlogSkeleton() {
    return (
        <div role="status" aria-label="Loading blog posts" className="contents">
            {Array.from({ length: 3 }, (_, i) => (
                // Phones stack the cards, so one is enough there.
                <div key={i} data-graffiti-avoid className={`w-80 rounded-md shrink-0 flex-col bg-card dark:ring-1 dark:ring-border ${i === 0 ? "flex" : "hidden md:flex"}`}>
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

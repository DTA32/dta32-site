export default function BlogSkeleton() {
    return (
        <div role="status" aria-label="Loading blog posts" className="contents">
            {Array.from({ length: 3 }, (_, i) => (
                // Phones stack the cards, so one is enough there.
                <div key={i} className={`w-80 rounded-md shrink-0 flex-col bg-white ${i === 0 ? "flex" : "hidden md:flex"}`}>
                    <div className="h-40 md:h-1/3 w-full bg-gray-500 rounded-t-md" />
                    <div className="p-4 flex flex-col gap-3 animate-pulse">
                        <div className="w-16 h-6 rounded bg-gray-300" />
                        <div className="w-40 h-7 rounded bg-gray-300" />
                        <div className="flex flex-col gap-2">
                            <div className="w-full h-4 rounded bg-gray-300" />
                            <div className="w-full h-4 rounded bg-gray-300" />
                            <div className="w-full h-4 rounded bg-gray-300" />
                            <div className="w-2/3 h-4 rounded bg-gray-300" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

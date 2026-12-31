"use client";
import { useState } from "react";

/** The first lines of a review. One with spoilers stays blurred until asked for. */
export default function Review({ text, hasSpoilers }: { text: string; hasSpoilers: boolean }) {
    const [hidden, setHidden] = useState(hasSpoilers);
    if (!hidden) return <p className="line-clamp-4 whitespace-pre-line">{text}</p>;
    return (
        <div className="relative">
            <p aria-hidden className="line-clamp-4 select-none whitespace-pre-line blur-[5px]">
                {text}
            </p>
            {/* Above the link that covers the ticket. */}
            <button
                type="button"
                onClick={() => setHidden(false)}
                className="relative z-10 mt-1.5 rounded border border-current px-2 py-0.5 hover:bg-black/10"
            >
                Show spoilers
            </button>
        </div>
    );
}

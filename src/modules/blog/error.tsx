"use client";
import WidgetError from "@/components/WidgetError";

export default function BlogError({ onRetry }: { onRetry: () => void }) {
    return (
        <div data-graffiti-avoid className="w-full">
            <WidgetError message="Couldn't load the blog posts" onRetry={onRetry} />
        </div>
    );
}

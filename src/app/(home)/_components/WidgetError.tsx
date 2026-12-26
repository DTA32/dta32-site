"use client";

export default function WidgetError({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <div role="alert" className="flex flex-col items-center gap-4 p-4 text-center">
            <p className="text-xl">{message}</p>
            <button type="button" onClick={onRetry} className="rounded-lg border border-current px-4 py-2 hover:bg-gray-500/20">
                Try again
            </button>
        </div>
    );
}

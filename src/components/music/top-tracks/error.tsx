"use client";
import WidgetError from "@/components/WidgetError";
import TopTracksFrame from "./TopTracksFrame";

export default function TopTracksError({ onRetry }: { onRetry: () => void }) {
    return (
        <TopTracksFrame>
            <div className="p-4">
                <WidgetError message="Couldn't load my top tracks" onRetry={onRetry} />
            </div>
        </TopTracksFrame>
    );
}

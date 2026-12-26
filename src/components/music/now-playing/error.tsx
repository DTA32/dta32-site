"use client";
import WidgetError from "@/components/WidgetError";
import NowPlayingFrame from "./NowPlayingFrame";
import Turntable from "./Turntable";

export default function NowPlayingError({ onRetry }: { onRetry: () => void }) {
    return (
        <NowPlayingFrame>
            <Turntable className="w-72 md:w-80" />
            <WidgetError message="Couldn't check what's playing" onRetry={onRetry} />
        </NowPlayingFrame>
    );
}

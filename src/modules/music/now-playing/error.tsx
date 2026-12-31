"use client";
import WidgetError from "@/components/WidgetError";
import NowPlayingFrame from "./NowPlayingFrame";
import Turntable from "./Turntable";

export default function NowPlayingError({ onRetry }: { onRetry: () => void }) {
    return (
        <NowPlayingFrame>
            <Turntable className="w-full max-w-72 md:w-80 md:max-w-none" />
            <WidgetError message="Couldn't check what's playing" onRetry={onRetry} />
        </NowPlayingFrame>
    );
}

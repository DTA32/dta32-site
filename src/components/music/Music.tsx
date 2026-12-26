"use client";
import dynamic from "next/dynamic";
import NowPlayingError from "./now-playing/error";
import NowPlayingSkeleton from "./now-playing/skeleton";
import TopTracksError from "./top-tracks/error";
import TopTracksSkeleton from "./top-tracks/skeleton";
import { ErrorBoundary } from "react-error-boundary";
import { cn } from "@/lib/utils";
import styles from "./Music.module.css";

// Client-only: now playing changes every few minutes, so a server render would already be stale.
// Both handle their own fetch errors; the boundaries below catch their code failing to load.
const NowPlaying = dynamic(() => import("./now-playing/NowPlaying"), { ssr: false, loading: () => <NowPlayingSkeleton /> });
const TopTracks = dynamic(() => import("./top-tracks/TopTracks"), { ssr: false, loading: () => <TopTracksSkeleton /> });

const reload = () => window.location.reload();

export default function Music({ className }: { className?: string }) {
    return (
        <div className={cn("w-full h-full py-6 md:py-12 overflow-hidden relative", className)}>
            <div className={`${styles.background} absolute inset-0 -z-10`}></div>
            <div className="flex flex-col lg:flex-row justify-between w-full h-full gap-8 lg:gap-16 overflow-y-auto lg:overflow-y-none lg:overflow-x-auto container">
                <div className="flex flex-col w-full h-full gap-4 lg:gap-0">
                    <ErrorBoundary fallback={<NowPlayingError onRetry={reload} />}>
                        <NowPlaying />
                    </ErrorBoundary>
                </div>
                <div className="flex justify-center lg:justify-end w-full h-full">
                    <ErrorBoundary fallback={<TopTracksError onRetry={reload} />}>
                        <TopTracks />
                    </ErrorBoundary>
                </div>
            </div>
        </div>
    );
}

"use client";
import dynamic from "next/dynamic";
import NowPlayingSkeleton from "./NowPlayingSkeleton";
import { Suspense } from "react";
import TopTracksSkeleton from "./TopTracksSkeleton";
import { ErrorBoundary } from "react-error-boundary";
import styles from "./Spotify.module.css";

// Client-only: now playing changes every few minutes, and a server render would reuse the first
// response for the whole server process (and mismatch on hydration).
const NowPlayingFull = dynamic(() => import("./NowPlayingFull"), { ssr: false, loading: () => <NowPlayingSkeleton /> });
const TopTracks = dynamic(() => import("./TopTracks"), { ssr: false, loading: () => <TopTracksSkeleton /> });

export default function Spotify() {
    return (
        <div className="w-full h-full py-6 md:py-12 overflow-hidden relative">
            <div className={`${styles.background} absolute inset-0 -z-10`}></div>
            <div className="flex flex-col lg:flex-row justify-between w-full h-full gap-8 lg:gap-16 overflow-y-auto lg:overflow-y-none lg:overflow-x-auto container">
                <div className="flex flex-col w-full h-full gap-4 lg:gap-0">
                    <ErrorBoundary fallback={<NowPlayingSkeleton/>}>
                        <Suspense fallback={<NowPlayingSkeleton />}>
                            <NowPlayingFull />
                        </Suspense>
                    </ErrorBoundary>
                </div>
                <div className="flex justify-center lg:justify-end w-full h-full">
                    <ErrorBoundary fallback={<TopTracksSkeleton/>}>
                        <Suspense fallback={<TopTracksSkeleton />}>
                            <TopTracks />
                        </Suspense>
                    </ErrorBoundary>
                </div>
            </div>
        </div>
    );
}

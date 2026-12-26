import { cn } from "@/lib/utils";
import NowPlaying from "./now-playing/NowPlaying";
import TopTracks from "./top-tracks/TopTracks";
import styles from "./Music.module.css";

export default function Music({ className }: { className?: string }) {
    return (
        <div className={cn("w-full h-full py-6 md:py-12 overflow-hidden relative", className)}>
            <div className={`${styles.background} absolute inset-0 -z-10`}></div>
            <div className="flex flex-col lg:flex-row justify-between w-full h-full gap-8 lg:gap-16 overflow-y-auto lg:overflow-y-none lg:overflow-x-auto container">
                <div className="flex flex-col w-full h-full gap-4 lg:gap-0">
                    <NowPlaying />
                </div>
                <div className="flex justify-center lg:justify-end w-full h-full">
                    <TopTracks />
                </div>
            </div>
        </div>
    );
}

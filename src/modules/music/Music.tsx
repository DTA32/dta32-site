import Heading, { Subsection } from "@/components/Heading";
import { cn } from "@/lib/utils";
import NowPlaying from "./now-playing/NowPlaying";
import TopTracks from "./top-tracks/TopTracks";
import styles from "./Music.module.css";

type MusicProps = {
    className?: string;
    /** Inside a LazySection: load the widgets and background only once scrolled to. */
    lazy?: boolean;
};

export default function Music({ className, lazy = false }: MusicProps) {
    return (
        <section
            aria-labelledby="music-heading"
            className={cn("w-full h-full py-6 md:py-12 overflow-hidden relative", className)}
        >
            {/* Not shown in the design, but the section still needs a name. */}
            <Heading id="music-heading" className="sr-only">
                Music
            </Heading>
            <div className={`${styles.background} absolute inset-0 -z-10`}></div>
            {/* Dims the album wall at night. */}
            <div className="hidden dark:block absolute inset-0 -z-10 bg-black/45"></div>
            <div className="flex flex-col lg:flex-row justify-between w-full h-full gap-8 lg:gap-16 overflow-y-auto lg:overflow-y-none lg:overflow-x-auto container">
                <div className="flex flex-col w-full h-full gap-4 lg:gap-0">
                    <Subsection>
                        <NowPlaying lazy={lazy} />
                    </Subsection>
                </div>
                <div className="flex justify-center lg:justify-end w-full h-full">
                    <Subsection>
                        <TopTracks lazy={lazy} />
                    </Subsection>
                </div>
            </div>
        </section>
    );
}

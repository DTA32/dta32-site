import Heading, { Subsection } from "@/components/Heading";
import { cn } from "@/lib/utils";
import NowPlaying from "./now-playing/NowPlaying";
import TopTracks from "./top-tracks/TopTracks";
import Vinyls from "./vinyls/Vinyls";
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
            className={cn("flex flex-col w-full min-h-screen pt-10 pb-6 md:py-12 overflow-hidden relative", className)}
        >
            {/* Not shown in the design, but the section still needs a name. */}
            <Heading id="music-heading" className="sr-only">
                Music
            </Heading>
            <div className={`${styles.background} absolute inset-y-0 left-0 -z-10`}></div>
            {/* Dims the album wall at night. */}
            <div className="hidden dark:block absolute inset-0 -z-10 bg-black/45"></div>
            <div className="flex flex-col lg:flex-row flex-1 gap-8 lg:gap-16 container">
                <div className="flex flex-col flex-1 min-w-0 gap-8">
                    <Subsection>
                        <NowPlaying lazy={lazy} />
                        <Vinyls lazy={lazy} />
                    </Subsection>
                </div>
                <div className="lg:self-center lg:w-[456px] lg:shrink-0">
                    <Subsection>
                        <TopTracks lazy={lazy} />
                    </Subsection>
                </div>
            </div>
        </section>
    );
}

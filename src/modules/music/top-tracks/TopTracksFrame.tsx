import { ReactNode } from "react";
import Heading from "@/components/Heading";

/** The card and header, the same while loading, loaded and failed. Glass only from md up, see NowPlayingFrame. */
export default function TopTracksFrame({ period, children }: { period?: ReactNode; children: ReactNode }) {
    return (
        <section
            aria-labelledby="top-tracks-heading"
            className="rounded-xl bg-gray-800/90 dark:bg-card/90 md:bg-gray-500/50 md:dark:bg-card/70 flex flex-col w-1/2 min-w-fit h-fit text-zinc-200 md:backdrop-blur-md"
        >
            <header className="rounded-t-xl bg-gray-900/50 md:bg-gray-600/50 dark:bg-background/50 w-full flex flex-col items-center p-2">
                <Heading id="top-tracks-heading" className="text-3xl">
                    Top tracks
                </Heading>
                {period}
            </header>
            {children}
        </section>
    );
}

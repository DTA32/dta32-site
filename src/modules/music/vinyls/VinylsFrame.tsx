import { ReactNode } from "react";
import Heading from "@/components/Heading";

/** The card and header, the same while loading, loaded and failed. Glass only from md up, see NowPlayingFrame. */
export default function VinylsFrame({ summary, children }: { summary?: ReactNode; children: ReactNode }) {
    return (
        <section
            aria-labelledby="vinyls-heading"
            className="overflow-hidden rounded-xl bg-gray-800/90 dark:bg-card/90 md:bg-gray-500/50 md:dark:bg-card/70 text-zinc-200 md:backdrop-blur-md"
        >
            <header className="flex flex-col items-center p-2 bg-gray-900/50 md:bg-gray-600/50 dark:bg-background/50">
                <Heading id="vinyls-heading" className="text-3xl">
                    My vinyls
                </Heading>
                {summary}
            </header>
            {children}
        </section>
    );
}

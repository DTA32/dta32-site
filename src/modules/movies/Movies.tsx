import Link from "next/link";
import Heading, { Subsection } from "@/components/Heading";
import { cached, prerenderData } from "@/lib/prerender";
import { cn } from "@/lib/utils";
import { fetchMovies, PAGE_SIZE, RECENT } from "./api";
import MoviesClient from "./MoviesClient";
import styles from "./Movies.module.css";

type MoviesProps = {
    className?: string;
    /** Every film, by month, instead of only the latest. */
    all?: boolean;
    /** Inside a LazySection: load the films and background only once scrolled to. */
    lazy?: boolean;
};

export default async function Movies({ className, all = false, lazy = false }: MoviesProps) {
    const initial = lazy ? undefined : await prerenderData(() => fetchMovies(1, all ? PAGE_SIZE : RECENT, cached));

    return (
        <section
            aria-labelledby="movies-heading"
            // Dark in both themes.
            className={cn(
                styles.hall,
                "relative min-h-screen overflow-hidden pt-12 pb-36 text-zinc-200 md:pb-[168px]",
                className,
            )}
        >
            <div aria-hidden className={styles.seats} />
            <div className="container relative flex flex-col items-center gap-8 md:gap-10">
                <header className="flex flex-col items-center gap-2 text-center">
                    <Heading id="movies-heading" className="text-4xl">
                        <Link href="/movies">Movies</Link>
                    </Heading>
                    <p className="text-xl">what i watched recently</p>
                </header>
                <Subsection>
                    <MoviesClient initial={initial} all={all} />
                </Subsection>
            </div>
        </section>
    );
}

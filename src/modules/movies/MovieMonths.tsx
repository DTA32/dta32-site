"use client";
import { useCallback, useEffect, useRef } from "react";
import Heading, { Subsection } from "@/components/Heading";
import { monthOf } from "@/lib/date";
import { usePages } from "@/lib/use-pages";
import { fetchMovies, PAGE_SIZE } from "./api";
import Ticket, { SmallTicket, Tickets } from "./Ticket";
import { Movie } from "./types";

const UNDATED = "Watched before";

/** Films under the month they were watched in. The ones without a date come last, together. */
export default function MovieMonths({ first }: { first: Movie[] }) {
    const { items, hasMore, loadMore } = usePages(first, PAGE_SIZE, useCallback((page) => fetchMovies(page, PAGE_SIZE), []));
    const end = useRef<HTMLDivElement>(null);

    // Watches again after each page, in case the end is still in view.
    useEffect(() => {
        if (!hasMore) return;
        const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && void loadMore(), {
            rootMargin: "100% 0px",
        });
        observer.observe(end.current!);
        return () => observer.disconnect();
    }, [hasMore, loadMore, items.length]);

    const months = new Map<string, Movie[]>();
    for (const movie of items) {
        const month = movie.watched_on ? monthOf(movie.watched_on) : UNDATED;
        months.set(month, [...(months.get(month) ?? []), movie]);
    }

    return (
        <>
            {Array.from(months).map(([month, movies]) => (
                <section key={month} className="flex w-full max-w-[1240px] flex-col gap-5">
                    <Heading className="text-2xl">{month}</Heading>
                    <Subsection>
                        <Tickets small={month === UNDATED}>
                            {movies.map((movie) => (
                                <li key={movie.id}>
                                    {month === UNDATED ? <SmallTicket movie={movie} /> : <Ticket movie={movie} />}
                                </li>
                            ))}
                        </Tickets>
                    </Subsection>
                </section>
            ))}
            <div ref={end} aria-hidden />
        </>
    );
}

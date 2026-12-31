"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLetterboxd } from "@fortawesome/free-brands-svg-icons/faLetterboxd";
import { ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import WidgetError from "@/components/WidgetError";
import { profiles } from "@/lib/profiles";
import { fetchMovies, PAGE_SIZE, RECENT } from "./api";
import MovieMonths from "./MovieMonths";
import MoviesSkeleton from "./skeleton";
import Ticket, { Tickets } from "./Ticket";
import { Movie } from "./types";

const pill = "flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white hover:bg-white/20";

export default function MoviesClient({ initial, all }: { initial?: Movie[]; all: boolean }) {
    const load = useCallback(() => fetchMovies(1, all ? PAGE_SIZE : RECENT), [all]);
    return (
        <>
            <AsyncWidget
                initial={initial}
                load={load}
                skeleton={<MoviesSkeleton />}
                error={(retry) => <WidgetError message="Couldn't load my movies" onRetry={retry} />}
            >
                {(movies) =>
                    movies.length === 0 ? (
                        <p className="py-16 text-xl">No movies yet</p>
                    ) : all ? (
                        <MovieMonths first={movies} />
                    ) : (
                        <Tickets>
                            {movies.map((movie, i) => (
                                // Phones stack the tickets, so there the last one is left for the full list.
                                <li key={movie.id} className={i === RECENT - 1 ? "hidden md:block" : undefined}>
                                    <Ticket movie={movie} />
                                </li>
                            ))}
                        </Tickets>
                    )
                }
            </AsyncWidget>
            {all ? (
                <a href={profiles.letterboxd} target="_blank" rel="noopener noreferrer" className={pill}>
                    <FontAwesomeIcon icon={faLetterboxd} className="h-[18px]" />
                    Everything on Letterboxd
                    <ExternalLink aria-hidden className="h-3 w-3" />
                </a>
            ) : (
                <Link href="/movies" className={pill}>
                    All movies
                    <ChevronRight aria-hidden className="h-4 w-4" />
                </Link>
            )}
        </>
    );
}

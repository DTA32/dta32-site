import { Space_Mono } from "next/font/google";
import Image from "next/image";
import { ReactNode } from "react";
import Heading from "@/components/Heading";
import Stars from "@/components/Stars";
import { formatDay } from "@/lib/date";
import Review from "./Review";
import styles from "./Ticket.module.css";
import { Movie } from "./types";

const ticketFont = Space_Mono({ subsets: ["latin"], weight: ["400", "700"] });

export function Tickets({ children }: { children: ReactNode }) {
    return (
        <ul role="list" className="grid w-full max-w-[1240px] gap-4 md:gap-6 lg:grid-cols-2">
            {children}
        </ul>
    );
}

/** A film as a cinema ticket. The whole ticket opens it on Letterboxd. */
export default function Ticket({ movie }: { movie: Movie }) {
    return (
        <article className={`${ticketFont.className} ${styles.ticket}`}>
            <div className={styles.paper} />
            <div className="absolute left-3 top-[27px] h-[150px] w-[100px] overflow-hidden rounded-sm bg-[#3b4252] md:top-3 md:h-[216px] md:w-36">
                {movie.poster && <Image src={movie.poster} alt="" width={144} height={216} className="h-full w-full object-cover" />}
            </div>
            <div className="absolute inset-y-3.5 left-[138px] right-3.5 flex flex-col gap-1.5 text-xs leading-[17px] md:inset-y-[18px] md:left-[188px] md:right-20 md:gap-2 md:text-[13px] md:leading-5">
                <Heading className="line-clamp-2 shrink-0 text-sm font-bold uppercase leading-[18px] md:text-xl md:leading-[26px]">
                    <a href={movie.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:-inset-y-[18px] after:-left-[188px] after:-right-20">
                        {movie.title}
                    </a>
                </Heading>
                {movie.watched_on ? (
                    <p className="uppercase text-[#5b5f69]">
                        <span className="hidden md:inline">Watched </span>
                        <time dateTime={movie.watched_on.slice(0, 10)}>{formatDay(movie.watched_on)}</time>
                    </p>
                ) : (
                    movie.year && <p className="text-[#5b5f69]">{movie.year}</p>
                )}
                {movie.rating !== null && <Stars rating={movie.rating} className="text-[#b3202c] md:text-lg md:leading-5" />}
                {movie.review ? (
                    <Review text={movie.review} hasSpoilers={movie.has_spoilers} />
                ) : (
                    movie.rating !== null && <p>No review, only stars.</p>
                )}
            </div>
            <div aria-hidden className={styles.barcode} />
        </article>
    );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import BlogCard from "./BlogCard";
import TweetCard from "./TweetCard";
import { Preview } from "./types";

/** A row that scrolls sideways, or a grid: 4 x 2 on desktop. */
export type CardsLayout = "row" | "grid";

type BlogCardsProps = {
    articles: Preview[];
    layout: CardsLayout;
    /** Where "Show more" after the last card goes. */
    more?: string;
};

export const layouts = {
    // On phones the row runs off both edges of the screen.
    row: "flex self-stretch gap-5 md:gap-12 overflow-x-auto snap-x -mx-8 px-8 scroll-px-8 md:mx-0 md:px-0 md:scroll-px-0 -my-2 py-2",
    grid: "grid w-full gap-6 md:grid-cols-2 xl:grid-cols-4",
};

export const itemOf = { row: "w-[290px] md:w-80 shrink-0 flex snap-start", grid: "flex min-w-0" };

export default function BlogCards({ articles, layout, more }: BlogCardsProps) {
    if (articles.length === 0)
        return (
            // As tall as a row of cards, so filtering doesn't move the rest of the page.
            <p data-graffiti-avoid className="flex min-h-[25.25rem] w-full items-center justify-center text-2xl">
                No posts yet
            </p>
        );
    return (
        // role: Safari drops list semantics from lists without bullets.
        <ul role="list" data-graffiti-avoid className={layouts[layout]}>
            {articles.map((article) => (
                <li key={article.slug ?? article.source_url} className={itemOf[layout]}>
                    {article.source === "twitter" ? <TweetCard {...article} /> : <BlogCard {...article} />}
                </li>
            ))}
            {more && (
                <li className="flex shrink-0 snap-start">
                    <Link
                        href={more}
                        className="group flex w-32 flex-col items-center justify-center gap-3"
                    >
                        <span className="rounded-full border border-foreground p-3.5 group-hover:bg-foreground group-hover:text-background">
                            <ArrowRight aria-hidden className="h-5 w-5" />
                        </span>
                        Show more
                    </Link>
                </li>
            )}
        </ul>
    );
}

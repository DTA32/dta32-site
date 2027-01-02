import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { postsPath } from "../api";
import { pillStyle } from "../pill";

export default function Pagination({ page, last, category }: { page: number; last: number; category?: string }) {
    if (last <= 1) return null;
    return (
        <nav aria-label="Pages of posts" data-graffiti-avoid>
            <ul role="list" className="flex items-center gap-1.5 md:gap-2">
                <li>
                    <Arrow label="Newer posts" to={page > 1 ? postsPath(page - 1, category) : undefined}>
                        <ChevronLeft aria-hidden className="h-4 w-4" />
                    </Arrow>
                </li>
                {pagesAround(page, last).map((n, i) =>
                    n === null ? (
                        <li key={`gap-${i}`} aria-hidden>
                            …
                        </li>
                    ) : (
                        <li key={n}>
                            <Link
                                href={postsPath(n, category)}
                                aria-label={`Page ${n}`}
                                aria-current={n === page ? "page" : undefined}
                                className={cn(pillStyle(n === page), round)}
                            >
                                {n}
                            </Link>
                        </li>
                    ),
                )}
                <li>
                    <Arrow label="Older posts" to={page < last ? postsPath(page + 1, category) : undefined}>
                        <ChevronRight aria-hidden className="h-4 w-4" />
                    </Arrow>
                </li>
            </ul>
        </nav>
    );
}

const round = "flex h-10 min-w-10 items-center justify-center px-2 py-0";

/** The first, the last and the ones next to the current page, with null where pages are left out. */
function pagesAround(page: number, last: number) {
    const shown = Array.from({ length: last }, (_, i) => i + 1).filter(
        (n) => n === 1 || n === last || Math.abs(n - page) <= 1,
    );
    return shown.flatMap((n, i) => (i > 0 && n - shown[i - 1] > 1 ? [null, n] : [n]));
}

/** A link, or the same in gray when there's no such page. */
function Arrow({ label, to, children }: { label: string; to?: string; children: ReactNode }) {
    const style = cn(pillStyle(false), round);
    if (!to)
        return (
            <span aria-hidden className={cn(style, "pointer-events-none opacity-40")}>
                {children}
            </span>
        );
    return (
        <Link href={to} aria-label={label} className={style}>
            {children}
        </Link>
    );
}

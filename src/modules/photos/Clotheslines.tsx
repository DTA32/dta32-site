"use client";
import { PointerEvent, useEffect, useRef } from "react";
import { usePages } from "@/lib/use-pages";
import { fetchPhotos, PAGE_SIZE } from "./api";
import Line from "./Line";
import styles from "./Photos.module.css";
import { Photo } from "./types";

// Starts a bit along the line, so it runs off both edges of the screen from the beginning.
const START = 200;
// Load the next photos when there's less than this left to scroll.
const AHEAD = 1500;

/** Two lines of photos that scroll sideways together, with more photos hung up as you go. */
export default function Clotheslines({ first }: { first: Photo[] }) {
    const { items, loadMore } = usePages(first, PAGE_SIZE, fetchPhotos);
    const ref = useRef<HTMLDivElement>(null);
    const dragFrom = useRef<{ x: number; scroll: number }>(undefined);

    useEffect(() => {
        ref.current!.scrollLeft = START;
    }, []);

    const onScroll = () => {
        const { scrollWidth, scrollLeft, clientWidth } = ref.current!;
        if (scrollWidth - scrollLeft - clientWidth < AHEAD) void loadMore();
    };
    // Also after each page, for screens wide enough to show it all.
    useEffect(onScroll, [items, loadMore]);

    // A mouse can't swipe, so let it drag. Touch and trackpads scroll by themselves.
    const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        dragFrom.current = { x: event.clientX, scroll: ref.current!.scrollLeft };
        ref.current!.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
        if (dragFrom.current) ref.current!.scrollLeft = dragFrom.current.scroll - (event.clientX - dragFrom.current.x);
    };
    const onPointerEnd = () => {
        dragFrom.current = undefined;
    };

    return (
        <div
            ref={ref}
            role="region"
            aria-label="Photos, scrolls sideways"
            // Focusable, so the arrow keys can scroll it.
            tabIndex={0}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            className={styles.scroller}
        >
            <div className="flex w-max min-w-full flex-col gap-2 md:gap-5">
                <Line photos={items.filter((_, i) => i % 2 === 0)} />
                <Line photos={items.filter((_, i) => i % 2 === 1)} second />
            </div>
        </div>
    );
}

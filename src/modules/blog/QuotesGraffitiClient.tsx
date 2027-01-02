"use client";
import { Sedgwick_Ave } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { Placement, Rect, scatter } from "./scatter";

const graffitiFont = Sedgwick_Ave({ subsets: ["latin"], weight: "400" });

/**
 * Quotes scattered over the section, differently on every visit, around whatever is marked with `data-graffiti-avoid`.
 * Placed in the browser, because only it knows how big everything is. Hidden until then.
 */
export default function QuotesGraffitiClient({ quotes }: { quotes: string[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const [placements, setPlacements] = useState<(Placement | null)[]>([]);

    useEffect(() => {
        const wall = ref.current!;
        const section = wall.parentElement!;
        let frame = 0;
        // Picked once, so they only move when they have to. The first quotes get a spot first, so the order
        // decides which ones fit.
        const order = quotes.map((_, i) => ({ i, seed: Math.random() })).sort((a, b) => a.seed - b.seed);

        const place = () => {
            const origin = wall.getBoundingClientRect();
            // The section's top padding is where the navbar floats, on /blog.
            const top = parseFloat(getComputedStyle(section).paddingTop);
            const area: Rect = { x: 0, y: top, width: origin.width, height: origin.height - top };
            const obstacles = Array.from(section.querySelectorAll("[data-graffiti-avoid]"), (element) => {
                const { x, y, width, height } = element.getBoundingClientRect();
                return { x: x - origin.x, y: y - origin.y, width, height };
            });
            // offsetWidth and offsetHeight ignore the rotation.
            const items = order.map(({ i, seed }) => {
                const element = wall.children[i] as HTMLElement;
                return { seed: String(seed), width: element.offsetWidth, height: element.offsetHeight };
            });
            const spots: (Placement | null)[] = [];
            scatter(items, area, obstacles).forEach((spot, n) => (spots[order[n].i] = spot));
            setPlacements(spots);
        };
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(place);
        };

        // Fires once right away, then whenever the section's size changes.
        const resize = new ResizeObserver(schedule);
        resize.observe(section);
        // The cards can change after the first render: refreshed posts, skeleton, error.
        const content = new MutationObserver(schedule);
        content.observe(section, { childList: true, subtree: true });
        // The handwriting font changes how wide the quotes are.
        void document.fonts.ready.then(schedule);

        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            content.disconnect();
        };
    }, [quotes]);

    return (
        <div
            ref={ref}
            aria-hidden
            className={`${graffitiFont.className} absolute inset-0 z-0 opacity-30 blur-[1px] select-none pointer-events-none overflow-clip md:text-lg`}
        >
            {quotes.map((quote, i) => {
                const spot = placements[i];
                return (
                    <p
                        key={i}
                        className={`absolute whitespace-nowrap transition-opacity duration-500 ${spot ? "" : "opacity-0"}`}
                        style={
                            spot
                                ? { left: spot.x, top: spot.y, transform: `translate(-50%, -50%) rotate(${spot.angle}deg)` }
                                : undefined
                        }
                    >
                        {quote}
                    </p>
                );
            })}
        </div>
    );
}

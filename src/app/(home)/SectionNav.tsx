"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, Camera, Film, House, Mail, Music } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
    { id: "home", label: "Home", Icon: House },
    { id: "blog", label: "Blog", Icon: BookOpen },
    { id: "music", label: "Music", Icon: Music },
    { id: "photos", label: "Photos", Icon: Camera },
    { id: "movies", label: "Movies", Icon: Film },
    { id: "contact", label: "Contact", Icon: Mail },
];

const HIDE_AFTER = 2000;
// Shorter on mobile, where it covers more of the content.
const HIDE_AFTER_MOBILE = 1000;

/**
 * Links to the sections, like the "On this page" list in docs. Shows up on scroll and fades out again
 * a moment later.
 */
export default function SectionNav() {
    const [visible, setVisible] = useState(false);
    const [current, setCurrent] = useState("home");
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const hovered = useRef(false);

    const show = useCallback(() => {
        setVisible(true);
        clearTimeout(timer.current);
        if (hovered.current) return;
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        timer.current = setTimeout(() => setVisible(false), isMobile ? HIDE_AFTER_MOBILE : HIDE_AFTER);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            show();
            // The last section that has reached the middle of the screen.
            const reached = sections.filter(({ id }) => {
                const section = document.getElementById(id);
                return section && section.getBoundingClientRect().top <= window.innerHeight / 2;
            });
            setCurrent(reached.at(-1)?.id ?? "home");
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            clearTimeout(timer.current);
        };
    }, [show]);

    const onEnter = () => {
        hovered.current = true;
        show();
    };
    const onLeave = () => {
        hovered.current = false;
        show();
    };

    return (
        <nav
            aria-label="Sections"
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
            className={cn(
                "fixed left-4 top-1/2 z-30 -translate-y-1/2 transition duration-300 motion-reduce:transition-none",
                // No background of its own. Blog and Photos can be light with dark pictures, or the other way
                // around, so there the text inverts what's behind it. That fails on mid-tones like the album wall, so elsewhere it's white with a shadow.
                "text-white",
                current === "blog" || current === "photos" ? "mix-blend-difference" : "[filter:drop-shadow(0_1px_2px_rgb(0_0_0/0.8))]",
                // Hidden with opacity, so the links can still be reached with the keyboard, which shows it.
                !visible &&
                    "pointer-events-none -translate-x-4 opacity-0 has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:translate-x-0 has-[:focus-visible]:opacity-100",
            )}
        >
            <ul role="list">
                {sections.map(({ id, label, Icon }) => (
                    // The borders join up into one line, brighter next to the current section.
                    <li
                        key={id}
                        className={cn(
                            "border-l-2",
                            id === current
                                ? "border-white"
                                : "border-white/40",
                        )}
                    >
                        <a
                            href={`#${id}`}
                            aria-current={id === current ? "location" : undefined}
                            className={cn(
                                "flex items-center gap-2 py-1.5 pl-3 pr-1 text-xs transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current",
                                id === current ? "font-semibold" : "opacity-70",
                            )}
                        >
                            <Icon aria-hidden className="h-4 w-4" />
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

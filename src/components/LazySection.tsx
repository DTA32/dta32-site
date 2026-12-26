"use client";
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";

// True outside a LazySection, so the same widgets load straight away on their own page.
const Near = createContext(true);

/** Whether the surrounding LazySection has been scrolled close to. */
export const useNear = () => useContext(Near);

/**
 * Holds back what's inside until it's within half a screen of the viewport, then stays loaded.
 * AsyncWidget waits by itself. Other components can use useNear, and CSS `[data-near="false"]`.
 */
export default function LazySection({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [near, setNear] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setNear(true);
                observer.disconnect();
            },
            { rootMargin: "50% 0px" },
        );
        observer.observe(ref.current!);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} id={id} className={className} data-near={near}>
            <Near value={near}>{children}</Near>
        </div>
    );
}

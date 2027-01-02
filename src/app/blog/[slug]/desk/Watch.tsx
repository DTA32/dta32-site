"use client";
import { useEffect, useState } from "react";
import styles from "./Watch.module.css";

/** A watch with the visitor's own time and date. */
export default function Watch() {
    return (
        <div className={styles.watch}>
            <Hands />
        </div>
    );
}

/** Nothing until the browser says what time it is. */
function Hands() {
    const [now, setNow] = useState<Date>();

    useEffect(() => {
        const tick = () => setNow(new Date());
        const first = setTimeout(tick);
        const timer = setInterval(tick, 1000);
        return () => {
            clearTimeout(first);
            clearInterval(timer);
        };
    }, []);

    if (!now) return null;
    const minutes = now.getMinutes() + now.getSeconds() / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    return (
        <svg viewBox="0 0 220 400">
            {/* The middle of the dial. The watch lies slightly tilted. */}
            <g transform="translate(110 200) rotate(-6)">
                <text y="31" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">
                    {now.getDate()}
                </text>
                <g fill="#fff" stroke="#8f99a8" strokeWidth="0.6">
                    <path d="M-3 8V-22L0 -28L3 -22V8Z" transform={`rotate(${hours * 30})`} />
                    <path d="M-2.2 10V-36L0 -43L2.2 -36V10Z" transform={`rotate(${minutes * 6})`} />
                </g>
                <g fill="#dfe6ef" transform={`rotate(${now.getSeconds() * 6})`}>
                    <path d="M-0.6 16V-34H-2.4L0 -44L2.4 -34H0.6V16Z" />
                    <circle r="3.2" />
                </g>
            </g>
        </svg>
    );
}

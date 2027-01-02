"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Suusss.module.css";

const pool = [
    { name: "cyan", width: 100, height: 127 },
    { name: "lime", width: 100, height: 127 },
    { name: "orange", width: 100, height: 127 },
    { name: "red", width: 100, height: 127 },
    { name: "white", width: 100, height: 127 },
    { name: "munchlax", width: 84, height: 114 },
    { name: "snorlax", width: 150, height: 120 },
    { name: "grizzly", width: 76, height: 150 },
    { name: "panda", width: 79, height: 150 },
    { name: "ice-bear", width: 76, height: 150 },
];

/** In px/s, whatever the screen's width. */
const SPEED = 210;
/** Outside the screen on both sides, enough to hide the biggest one at any angle. */
const MARGIN = 200;

type Flyer = (typeof pool)[number] & { id: number; top: number; angle: number; clockwise: boolean; distance: number };

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Someone floats past every few seconds: who, when, how high and how they spin is random. */
export default function Crewmates() {
    const [flyers, setFlyers] = useState<Flyer[]>([]);

    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let id = 0;
        let recent: string[] = [];
        let timer: ReturnType<typeof setTimeout>;

        const spawn = () => {
            // In a hidden tab nobody would reach the other side, so they'd pile up.
            if (!document.hidden) {
                // Not one of the last three, so the same one doesn't keep coming back.
                const choices = pool.filter(({ name }) => !recent.includes(name));
                const next = choices[Math.floor(Math.random() * choices.length)];
                recent = [next.name, ...recent].slice(0, 3);
                const flyer = {
                    ...next,
                    id: id++,
                    top: between(0.08, 0.92),
                    angle: between(0, 360),
                    clockwise: Math.random() < 0.5,
                    distance: innerWidth + 2 * MARGIN,
                };
                setFlyers((others) => [...others, flyer]);
            }
            timer = setTimeout(spawn, between(5_000, 11_000));
        };
        timer = setTimeout(spawn);
        return () => clearTimeout(timer);
    }, []);

    return flyers.map(({ id, name, width, height, top, angle, clockwise, distance }) => (
        <div
            key={id}
            className={styles.flyer}
            style={{
                left: -MARGIN,
                top: `calc(${top} * (100% - ${height}px))`,
                translate: `${distance}px 0`,
                animationDuration: `${distance / SPEED}s`,
            }}
            // The spinning inside never ends, so this is about the flight.
            onAnimationEnd={() => setFlyers((all) => all.filter((flyer) => flyer.id !== id))}
        >
            <div style={{ rotate: `${angle}deg` }}>
                <Image
                    src={`/crewmates/${name}.webp`}
                    alt=""
                    width={width}
                    height={height}
                    loading="eager"
                    className={styles.crewmate}
                    style={{ animationDirection: clockwise ? "normal" : "reverse" }}
                    unoptimized
                />
            </div>
        </div>
    ));
}

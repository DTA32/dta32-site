"use client";
import Image from "next/image";
import { useNear } from "@/components/LazySection";
import styles from "./Turntable.module.css";

type TurntableProps = {
    /** Album art URL. Without it the record is plain black vinyl. */
    art?: string;
    alt?: string;
    spinning?: boolean;
    className?: string;
};

/**
 * Album art as a picture disc on a turntable. The photo has the record cut out
 * (reflections kept as translucent white), so the disc sits underneath it.
 * Geometry lives in Turntable.module.css.
 */
export default function Turntable({ art, alt = "", spinning = false, className = "" }: TurntableProps) {
    const near = useNear();
    return (
        <div className={`${styles.turntable} ${className}`}>
            <div className={styles.tilt}>
                <div className={styles.disc}>
                    {art ? (
                        <Image
                            src={art}
                            alt={alt}
                            width={512}
                            height={512}
                            className={`${styles.art} ${spinning ? "animate-[spin_5s_linear_infinite]" : ""}`}
                            loading="lazy"
                            unoptimized
                        />
                    ) : null}
                    <div className={styles.grooves} />
                </div>
            </div>
            {near && (
                <Image
                    src="/turntable/turntable.webp"
                    alt=""
                    width={720}
                    height={552}
                    className={styles.photo}
                    unoptimized
                    priority
                />
            )}
        </div>
    );
}

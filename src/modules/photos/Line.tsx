import { Sedgwick_Ave } from "next/font/google";
import Image from "next/image";
import { CSSProperties } from "react";
import styles from "./Photos.module.css";
import { Photo } from "./types";

const handwriting = Sedgwick_Ave({ subsets: ["latin"], weight: "400" });

// The rope is nailed to the wall after every 5 photos and hangs in between.
const PHOTOS_PER_NAIL = 5;
const TILTS = [-3, 2, -1.5, 3, -2, 1.5, -2.5, 2];

/** One clothesline. The second one is shifted, so the two don't look the same. */
export default function Line({ photos, second = false }: { photos: Photo[]; second?: boolean }) {
    if (photos.length === 0) return null;
    return (
        <div className={styles.line}>
            <ul role="list" className={`${styles.rope} ${second ? styles.second : ""}`}>
                {photos.map((photo, i) => {
                    const along = (((i + (second ? 0 : 3)) % PHOTOS_PER_NAIL) + 0.5) / PHOTOS_PER_NAIL;
                    // The same curve as in rope.svg.
                    const rope = 16 + 144 * along * (1 - along);
                    const tilt = TILTS[(i + (second ? 3 : 0)) % TILTS.length];
                    return (
                        <li key={photo.id}>
                            <figure
                                className={`${styles.polaroid} ${handwriting.className}`}
                                style={{ "--rope": `${rope}px`, "--tilt": `${tilt}deg` } as CSSProperties}
                            >
                                <div className="h-[186px] w-[186px] overflow-hidden bg-gray-500">
                                    {photo.image && (
                                        <Image
                                            src={photo.image}
                                            alt={photo.caption || "Photo without a caption"}
                                            width={186}
                                            height={186}
                                            draggable={false}
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                                <figcaption className="mt-3 h-7 truncate text-center text-lg">{photo.caption}</figcaption>
                                <Peg />
                            </figure>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

function Peg() {
    return (
        <svg aria-hidden width="18" height="46" viewBox="0 0 18 46" className={styles.peg}>
            <path d="M2 3Q2 0 5 0H8V46H5L2 40Z" fill="#D9A766" />
            <path d="M10 0H13Q16 0 16 3V40L13 46H10Z" fill="#C08B4A" />
            <rect y="17" width="18" height="4" rx="1.5" fill="#8C939C" />
            <circle cx="9" cy="19" r="3" fill="none" stroke="#6B727B" strokeWidth="1.6" />
        </svg>
    );
}

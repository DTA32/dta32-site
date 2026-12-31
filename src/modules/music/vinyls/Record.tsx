import Image from "next/image";
import { ReactNode } from "react";
import { Vinyl } from "../types";
import styles from "./Record.module.css";

/** The shelf the records stand on, scrolling sideways. */
export function Records({ children }: { children: ReactNode }) {
    return (
        <div className="overflow-x-auto">
            <div className="relative w-max min-w-full">
                <div
                    aria-hidden
                    className="absolute inset-x-0 top-48 h-3.5 bg-[url('/shelf.webp')] bg-cover shadow-[0_6px_12px_rgb(0_0_0/0.45)]"
                />
                <ul role="list" className="relative flex gap-5 px-4 pt-6 pb-5 md:gap-6 md:px-6">
                    {children}
                </ul>
            </div>
        </div>
    );
}

/** A sleeve with the disc sliding out. */
export default function Record({ vinyl }: { vinyl: Vinyl }) {
    return (
        <li className="w-56 shrink-0">
            <a href={vinyl.url} target="_blank" rel="noopener noreferrer" title={`${vinyl.title} by ${vinyl.artist}`} className="block">
                <div className="relative h-[168px]">
                    <div className={styles.disc} />
                    <div className="absolute left-0 top-0 h-[168px] w-[168px] overflow-hidden rounded-sm bg-gray-500 shadow-[4px_2px_10px_rgb(0_0_0/0.6)]">
                        {vinyl.cover && (
                            <Image src={vinyl.cover} alt="" width={168} height={168} className="h-full w-full object-cover" />
                        )}
                    </div>
                </div>
                <p className="mt-[26px] truncate pr-3.5">{vinyl.title}</p>
                <p className="truncate pr-3.5 text-sm">{vinyl.artist}</p>
            </a>
        </li>
    );
}

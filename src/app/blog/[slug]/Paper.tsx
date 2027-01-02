import { ReactNode } from "react";
import styles from "./Paper.module.css";

/** The post's sheet of paper, with a second one under it, held together by a paper clip. */
export default function Paper({ as: Tag = "div", children }: { as?: "div" | "article"; children: ReactNode }) {
    return (
        <main className="relative mx-2 mt-[72px] mb-6 max-w-3xl md:mt-24 md:mb-12 min-[784px]:mx-auto">
            {/* No filter on phones, where the page is one tall layer. */}
            <div aria-hidden className="absolute inset-0 md:[filter:drop-shadow(0_6px_10px_rgb(0_0_0/0.26))]">
                <div className={`${styles.sheet} bg-[#f1ece0] dark:bg-[#242a35]`} />
            </div>
            <Tag className="relative flex flex-col rounded-md bg-card shadow-[0_6px_18px_rgb(0_0_0/0.22)] dark:ring-1 dark:ring-border">
                {children}
            </Tag>
            <svg
                aria-hidden
                viewBox="0 0 22 62"
                fill="none"
                className="absolute -top-[17px] left-6 w-[22px] drop-shadow md:left-9"
            >
                <path
                    d="M5 16V46A6 6 0 0 0 17 46V11A4.5 4.5 0 0 0 8 11V42"
                    stroke="#8d949d"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                />
            </svg>
        </main>
    );
}

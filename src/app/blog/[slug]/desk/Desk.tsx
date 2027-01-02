import styles from "./Desk.module.css";
import Note from "./Note";
import Watch from "./Watch";

/**
 * The desk behind a post. It stays still while the post scrolls. The things on it only show when there's
 * room beside the post, and shrink with that room. What's on each side is one picture, except the
 * watch and the note, which change.
 */
export default function Desk({ note }: { note: string }) {
    return (
        <div
            aria-hidden
            className="fixed inset-0 -z-10 select-none overflow-hidden bg-[url('/desk/wood.webp')] bg-cover bg-top dark:bg-[url('/desk/wood-dark.webp')]"
        >
            <div className={styles.things}>
                <div className={styles.plant} />
                <div className={styles.left}>
                    <Watch />
                </div>
                <div className={styles.right}>
                    <Note>{note}</Note>
                </div>
            </div>
            {/* At night, a lamp in the corner is the only light. */}
            <div className={`${styles.night} absolute inset-0 hidden dark:block`} />
        </div>
    );
}

import WatchHands from "./WatchHands";
import styles from "./Desk.module.css";

/**
 * The desk behind a post. It stays still while the post scrolls. The things on it only show when there's
 * room beside the post, and shrink with that room. What's on each side is one picture, except what changes
 * or is easier to edit as text: the time on the watch and the note.
 */
export default function Desk() {
    return (
        <div
            aria-hidden
            className="fixed inset-0 -z-10 select-none overflow-hidden bg-[url('/desk/wood.webp')] bg-cover bg-top dark:bg-[url('/desk/wood-dark.webp')]"
        >
            <div className={styles.things}>
                <div className={styles.plant} />
                <div className={styles.left}>
                    <WatchHands />
                </div>
                <div className={styles.right}>
                    <svg viewBox="0 0 360 900">
                        <foreignObject x="37" y="196" width="178" height="168" transform="rotate(5 126 280)">
                            <p className={styles.note}>
                                maybe in
                                <br />
                                another universe
                            </p>
                        </foreignObject>
                    </svg>
                </div>
            </div>
            {/* At night, a lamp in the corner is the only light. */}
            <div className={`${styles.night} absolute inset-0 hidden dark:block`} />
        </div>
    );
}

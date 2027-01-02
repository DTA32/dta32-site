import styles from "./Note.module.css";

/** A sticky note. Long texts are cut off at its bottom edge. */
export default function Note({ children }: { children: string }) {
    return (
        <div className={styles.note}>
            <p className="line-clamp-5">{children}</p>
        </div>
    );
}

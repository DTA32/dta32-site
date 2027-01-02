import Crewmates from "./Crewmates";
import styles from "./Suusss.module.css";

/** Among Us style space: drifting stars, with spinning crewmates (and some Pokémon and bears) floating past. */
export default function Suusss() {
    return (
        <div className={styles.space} aria-hidden>
            <div className={styles.stars} />
            <Crewmates />
        </div>
    );
}

import Image from "next/image";
import styles from "./Suusss.module.css";

const crewmates = ["cyan", "lime", "orange", "red", "white"];

/** Among Us style space: drifting stars, with a spinning crewmate floating past every 10 seconds. */
export default function Suusss() {
    return (
        <div className={styles.space} aria-hidden>
            <div className={styles.stars} />
            {crewmates.map((color, i) => (
                <Image
                    key={color}
                    src={`/crewmates/${color}.webp`}
                    alt=""
                    width={100}
                    height={127}
                    className={styles.crewmate}
                    // Entry time, then a different starting angle for each.
                    style={{ animationDelay: `${i * 10}s, ${i * -0.83}s` }}
                    unoptimized
                />
            ))}
        </div>
    );
}

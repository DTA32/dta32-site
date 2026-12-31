import { Tickets } from "./Ticket";
import styles from "./Ticket.module.css";

export default function MoviesSkeleton() {
    return (
        <div role="status" aria-label="Loading movies" className="flex w-full justify-center">
            <Tickets>
                {Array.from({ length: 4 }, (_, i) => (
                    <li key={i} className={`${styles.ticket} ${i === 3 ? "hidden md:block" : ""}`}>
                        <div className={styles.paper} />
                        <div className="absolute left-3 top-[27px] h-[150px] w-[100px] rounded-sm bg-gray-400 md:top-3 md:h-[216px] md:w-36" />
                        <div className="absolute left-[138px] top-4 flex animate-pulse flex-col gap-3 md:left-[188px] md:top-5">
                            <div className="h-5 w-36 rounded bg-gray-300 md:w-56" />
                            <div className="h-4 w-24 rounded bg-gray-300 md:w-36" />
                            <div className="h-4 w-32 rounded bg-gray-300 md:w-64" />
                        </div>
                    </li>
                ))}
            </Tickets>
        </div>
    );
}

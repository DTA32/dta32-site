import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

/** Pill at the bottom of the hero that scrolls to the section with the id `to`. */
export default function ScrollDown({ to, label }: { to: string; label: string }) {
    return (
        <a
            href={`#${to}`}
            aria-label={label}
            // Placed with svh, not bottom: on phones the browser bar covers the end of a 100vh section.
            className="absolute z-10 top-[calc(100svh-5.5rem)] left-1/2 -translate-x-1/2 flex h-14 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
            <FontAwesomeIcon icon={faArrowDown} />
        </a>
    );
}

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDev } from "@fortawesome/free-brands-svg-icons/faDev";
import { faGoodreadsG } from "@fortawesome/free-brands-svg-icons/faGoodreadsG";
import { faMedium } from "@fortawesome/free-brands-svg-icons/faMedium";
import { faTwitter } from "@fortawesome/free-brands-svg-icons/faTwitter";
import { faMugSaucer } from "@fortawesome/free-solid-svg-icons";
import { profiles } from "@/lib/profiles";
import { cn } from "@/lib/utils";

const places = [
    { name: "Medium", icon: faMedium, href: profiles.medium },
    { name: "DEV", icon: faDev, href: profiles.devto },
    { name: "Twitter", icon: faTwitter, href: profiles.twitter },
    { name: "Goodreads", icon: faGoodreadsG, href: profiles.goodreads },
    // Keeps its name on phones, since nobody would guess it from the icon.
    { name: "My cafe diary", icon: faMugSaucer, href: profiles.cafes, always: true },
];

export default function OtherPlaces() {
    return (
        <nav aria-label="My other places" data-graffiti-avoid className="rounded-full border bg-card shrink-0 px-1 md:px-3">
            <ul role="list" className="flex">
                {places.map(({ name, icon, href, always }) => (
                    <li key={name} className="flex items-center border-border [&:not(:first-child)]:before:h-6 [&:not(:first-child)]:before:w-px [&:not(:first-child)]:before:bg-border">
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-[54px] items-center gap-2.5 whitespace-nowrap px-3 text-sm min-[390px]:px-3.5 hover:underline md:px-5 md:text-base"
                        >
                            <FontAwesomeIcon icon={icon} className="h-[18px]" />
                            <span className={cn(!always && "sr-only md:not-sr-only")}>{name}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

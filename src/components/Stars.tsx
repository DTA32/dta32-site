import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

/** A rating out of 5, in halves. The color comes from the parent's text color. */
export default function Stars({ rating, className }: { rating: number; className?: string }) {
    return (
        <span role="img" aria-label={`${rating} out of 5 stars`} className={cn("flex gap-0.5 text-sm", className)}>
            {[1, 2, 3, 4, 5].map((star) => (
                <FontAwesomeIcon
                    key={star}
                    icon={rating === star - 0.5 ? faStarHalfStroke : faStar}
                    className={rating < star - 0.5 ? "opacity-25" : undefined}
                />
            ))}
        </span>
    );
}

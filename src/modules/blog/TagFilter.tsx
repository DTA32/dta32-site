import Link from "next/link";
import { cached, prerenderData } from "@/lib/prerender";
import { cn } from "@/lib/utils";
import { categoryPath, categorySlug, fetchCategories } from "./api";

/** Links to the tag pages. `current` is the category being shown, if any. */
export default async function TagFilter({ current }: { current?: string }) {
    const categories = await prerenderData(() => fetchCategories(cached));
    if (!categories?.length) return null;
    const tags = [
        { label: "All", href: "/blog/tags", selected: !current },
        ...categories.map((category) => ({
            label: category,
            href: categoryPath(category),
            selected: !!current && categorySlug(category) === categorySlug(current),
        })),
    ];

    return (
        <nav aria-label="Tags" className="-mx-8 self-stretch overflow-x-auto md:mx-0">
            <ul role="list" className="mx-auto flex w-max gap-2 px-8 md:w-auto md:flex-wrap md:justify-center md:px-0">
                {tags.map(({ label, href, selected }) => (
                    <li key={href}>
                        <Link
                            href={href}
                            aria-current={selected ? "true" : undefined}
                            className={cn(
                                "block rounded-full border px-4 py-2",
                                selected
                                    ? "border-foreground bg-foreground text-background"
                                    : "bg-card hover:border-foreground/40",
                            )}
                        >
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

import Link from "next/link";
import { cached, prerenderData } from "@/lib/prerender";
import { categoryPath, categorySlug, fetchCategories } from "./api";
import { CategoryButtons } from "./CategoryFilter";
import { pillStyle } from "./pill";

type TagFilterProps = {
    /** The category being shown, if any. */
    current?: string;
    /** Filter the list on this page, inside a CategoryFilter, instead of linking to the tag pages. */
    clientSide?: boolean;
};

export default async function TagFilter({ current, clientSide = false }: TagFilterProps) {
    const categories = await prerenderData(() => fetchCategories(cached));
    if (!categories?.length) return null;
    const tags = [
        { label: "All", href: "/blog", selected: !current },
        ...categories.map((category) => ({
            label: category,
            href: categoryPath(category),
            selected: !!current && categorySlug(category) === categorySlug(current),
        })),
    ];
    const pills = (
        <ul role="list" className="mx-auto flex w-max gap-2 px-8 md:w-auto md:flex-wrap md:justify-center md:px-0">
            {clientSide ? (
                <CategoryButtons categories={categories} />
            ) : (
                tags.map(({ label, href, selected }) => (
                    <li key={href}>
                        <Link href={href} aria-current={selected ? "true" : undefined} className={pillStyle(selected)}>
                            {label}
                        </Link>
                    </li>
                ))
            )}
        </ul>
    );
    const row = "-mx-8 self-stretch overflow-x-auto md:mx-0";

    return clientSide ? (
        <div role="group" aria-label="Filter posts by tag" className={row}>
            {pills}
        </div>
    ) : (
        <nav aria-label="Tags" className={row}>
            {pills}
        </nav>
    );
}

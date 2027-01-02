"use client";
import { createContext, ReactNode, useContext, useState } from "react";
import { pillStyle } from "./pill";

type Filter = { category?: string; setCategory: (category?: string) => void };

const FilterContext = createContext<Filter | null>(null);

/** The category picked with CategoryButtons, or undefined for all of them. */
export const usePickedCategory = () => useContext(FilterContext)?.category;

/** Lets CategoryButtons filter the BlogList inside, without leaving the page. */
export function CategoryFilter({ children }: { children: ReactNode }) {
    const [category, setCategory] = useState<string>();
    return <FilterContext value={{ category, setCategory }}>{children}</FilterContext>;
}

export function CategoryButtons({ categories }: { categories: string[] }) {
    const filter = useContext(FilterContext)!;
    return [undefined, ...categories].map((category) => {
        const selected = category === filter.category;
        return (
            <li key={category ?? "All"}>
                <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => filter.setCategory(category)}
                    className={pillStyle(selected)}
                >
                    {category ?? "All"}
                </button>
            </li>
        );
    });
}

/** What to show while no category is picked. */
export const WithoutCategory = ({ children }: { children: ReactNode }) => (usePickedCategory() ? null : children);

/** Under the pills, like on a tag page: the picked category's description. */
export function PickedDescription({ descriptions }: { descriptions: Record<string, string> }) {
    const category = usePickedCategory();
    const description = category && descriptions[category];
    // The margin takes back the header's gap while this is empty.
    return (
        <div aria-live="polite" className="-mt-2">
            {description && <p className="mt-4 text-xl">{description}</p>}
        </div>
    );
}

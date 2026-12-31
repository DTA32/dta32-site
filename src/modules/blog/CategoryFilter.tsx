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

/** The picked category's description, or `children` for all of them and for one without a description. */
export function CategoryDescription({ descriptions, children }: { descriptions: Record<string, string>; children: ReactNode }) {
    const category = usePickedCategory();
    return (category && descriptions[category]) || children;
}

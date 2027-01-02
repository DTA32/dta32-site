"use client";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import { categoryPath, fetchArticles, PAGE_SIZE } from "./api";
import BlogCards from "./BlogCards";
import { usePickedCategory } from "./CategoryFilter";
import BlogError from "./error";
import BlogSkeleton from "./skeleton";
import { ArticlesPage } from "./types";

export default function BlogListClient({ initial }: { initial?: ArticlesPage }) {
    const category = usePickedCategory();
    const load = useCallback(() => fetchArticles({ category, preview: true }), [category]);
    const more = (total: number) => {
        if (!category) return "/blog";
        // A picked category continues on its own page, if there's more of it.
        return total > PAGE_SIZE ? categoryPath(category) : undefined;
    };

    return (
        <AsyncWidget
            // Another category starts over: its own skeleton and error, and back at the first card.
            key={category}
            initial={category ? undefined : initial}
            load={load}
            skeleton={<BlogSkeleton layout="row" />}
            error={(retry) => <BlogError onRetry={retry} />}
        >
            {({ total, items }) => <BlogCards articles={items} layout="row" more={more(total)} />}
        </AsyncWidget>
    );
}

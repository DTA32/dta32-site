"use client";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchArticles } from "./api";
import BlogCards from "./BlogCards";
import { usePickedCategory } from "./CategoryFilter";
import BlogError from "./error";
import BlogSkeleton from "./skeleton";
import { Preview } from "./types";

type BlogListClientProps = { initial?: Preview[]; category?: string; limit?: number; layout: "row" | "grid" };

export default function BlogListClient({ initial, category: fixed, limit, layout }: BlogListClientProps) {
    const picked = usePickedCategory();
    const category = picked ?? fixed;
    const load = useCallback(() => fetchArticles(category, limit), [category, limit]);
    return (
        <AsyncWidget
            // Another category starts over: its own skeleton and error, and back at the first card.
            key={category}
            initial={picked ? undefined : initial}
            load={load}
            skeleton={<BlogSkeleton layout={layout} />}
            error={(retry) => <BlogError onRetry={retry} />}
        >
            {(articles) => <BlogCards articles={articles} layout={layout} />}
        </AsyncWidget>
    );
}

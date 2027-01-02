"use client";
import { useCallback } from "react";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchArticles, PAGE_SIZE } from "../api";
import BlogCards from "../BlogCards";
import BlogError from "../error";
import BlogSkeleton from "../skeleton";
import { ArticlesPage } from "../types";
import Pagination from "./Pagination";

type PagedListClientProps = { initial?: ArticlesPage; page: number; category?: string };

export default function PagedListClient({ initial, page, category }: PagedListClientProps) {
    const load = useCallback(() => fetchArticles({ page, category }), [page, category]);
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<BlogSkeleton layout="grid" />}
            error={(retry) => <BlogError onRetry={retry} />}
        >
            {({ total, items }) => (
                <div className="flex w-full flex-col items-center gap-8">
                    <BlogCards articles={items} layout="grid" />
                    <Pagination page={page} last={Math.ceil(total / PAGE_SIZE)} category={category} />
                </div>
            )}
        </AsyncWidget>
    );
}

"use client";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchArticles } from "./api";
import BlogCards from "./BlogCards";
import BlogError from "./error";
import BlogSkeleton from "./skeleton";
import { Preview } from "./types";

const load = () => fetchArticles();

export default function BlogListClient({ initial }: { initial?: Preview[] }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<BlogSkeleton />}
            error={(retry) => <BlogError onRetry={retry} />}
        >
            {(articles) => <BlogCards articles={articles} />}
        </AsyncWidget>
    );
}

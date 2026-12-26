"use client";
import { apiGet } from "@/lib/api";
import AsyncWidget from "@/components/AsyncWidget";
import BlogCards from "./BlogCards";
import BlogError from "./error";
import BlogSkeleton from "./skeleton";
import { Preview } from "./types";

const fetchArticles = () => apiGet<Preview[]>("/v3/blog");

export default function BlogListClient() {
    return (
        <AsyncWidget
            load={fetchArticles}
            skeleton={<BlogSkeleton />}
            error={(retry) => <BlogError onRetry={retry} />}
        >
            {(articles) => <BlogCards articles={articles} />}
        </AsyncWidget>
    );
}

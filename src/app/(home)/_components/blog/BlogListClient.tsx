"use client";
import { apiGet } from "@/lib/api";
import AsyncWidget from "../AsyncWidget";
import WidgetError from "../WidgetError";
import BlogCards from "./BlogCards";
import BlogSkeleton from "./BlogSkeleton";
import { Preview } from "./types";

const fetchArticles = () => apiGet<Preview[]>("/v3/blog");

export default function BlogListClient() {
    return (
        <AsyncWidget
            load={fetchArticles}
            skeleton={<BlogSkeleton />}
            error={(retry) => (
                <div className="w-full">
                    <WidgetError message="Couldn't load the blog posts" onRetry={retry} />
                </div>
            )}
        >
            {(articles) => <BlogCards articles={articles} />}
        </AsyncWidget>
    );
}

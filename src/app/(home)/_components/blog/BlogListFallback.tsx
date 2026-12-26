"use client";
import dynamic from "next/dynamic";
import BlogSkeleton from "./BlogSkeleton";

/**
 * Used when the server couldn't get the posts: the browser asks the API itself. The page is cached,
 * so asking the server again would return the same failure until it revalidates.
 */
const BlogListFallback = dynamic(() => import("./BlogListClient"), { ssr: false, loading: () => <BlogSkeleton /> });

export default BlogListFallback;

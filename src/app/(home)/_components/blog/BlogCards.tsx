import BlogCard from "./BlogCard";
import { Preview } from "./types";

export default function BlogCards({ articles }: { articles: Preview[] }) {
    if (articles.length === 0) return <p className="w-full text-2xl text-center">No posts yet</p>;
    return (
        <>
            {articles.map((article) => (
                <BlogCard key={article.slug} {...article} />
            ))}
        </>
    );
}

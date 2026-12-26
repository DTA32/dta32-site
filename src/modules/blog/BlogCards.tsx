import BlogCard from "./BlogCard";
import { Preview } from "./types";

export default function BlogCards({ articles }: { articles: Preview[] }) {
    if (articles.length === 0) return <p data-graffiti-avoid className="w-full text-2xl text-center">No posts yet</p>;
    return (
        // A row of its own, so its cards stretch to the same height while the parent centers it.
        // role: Safari drops list semantics from lists without bullets.
        <ul role="list" data-graffiti-avoid className="flex flex-col md:flex-row gap-6 md:gap-12 shrink-0">
            {articles.map((article) => (
                <li key={article.slug} className="w-80 shrink-0 flex snap-start">
                    <BlogCard {...article} />
                </li>
            ))}
        </ul>
    );
}

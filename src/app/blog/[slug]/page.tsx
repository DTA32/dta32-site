import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Markdown from "react-markdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faIcons, faCalendarDay } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { apiGet, ApiError } from "@/lib/api";

type Article = {
    id: string;
    active: boolean;
    category: string;
    content: string;
    date_created: string;
    image: string;
    slug: string;
    title: string;
};

async function fetchArticle(slug: string) {
    try {
        return await apiGet<Article>(`/v3/blog/${encodeURIComponent(slug)}`, { next: { revalidate: 60 } });
    } catch (err) {
        if (err instanceof ApiError && err.status === 404) notFound();
        throw err;
    }
}

type PageProps = { params: Promise<{ slug: string }> };

const imageOf = (article: Article) => article.image || "https://static.dta32.my.id/personal/blogPlaceholder.jpg";

// The post's opening as plain text: markdown stripped, cut at a word near 160 characters.
function excerpt(markdown: string) {
    const text = markdown
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.|-{3,})(\s+|$)/gm, "")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    return text.length <= 160 ? text : `${text.slice(0, 160).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await fetchArticle(slug);
    const description = excerpt(article.content);
    const url = `/blog/${encodeURIComponent(article.slug)}`;
    return {
        title: article.title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title: article.title,
            description,
            type: "article",
            url,
            publishedTime: article.date_created,
            images: [imageOf(article)],
        },
        twitter: { card: "summary_large_image" },
    };
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const data = await fetchArticle(slug);
    const imageSrc = imageOf(data);
    const dateCreatedRaw: Date = new Date(data.date_created);
    const dateCreated: string =
        dateCreatedRaw.getDate() + "-" + (dateCreatedRaw.getMonth() + 1) + "-" + dateCreatedRaw.getFullYear();
    return (
        <main className="mt-16 m-2">
            <article className="rounded-md shadow-md max-w-3xl mx-auto flex flex-col bg-card dark:ring-1 dark:ring-border">
                <Image
                    src={imageSrc}
                    alt=""
                    className="rounded-t-md w-full bg-gray-500 h-[240px] object-cover"
                    width={320}
                    height={240}
                />
                <div className="p-4 flex flex-col">
                    <header className="flex flex-col md:flex-row gap-2">
                        <h1 className="font-semibold text-3xl w-full">{data.title}</h1>
                        <div className="flex flex-col text-sm gap-1 min-w-fit">
                            <Link href={`/blog/tags/${data.category}`} className="flex gap-2 items-center">
                                <FontAwesomeIcon icon={faIcons} className="w-4" />
                                <p>{data.category}</p>
                            </Link>
                            <div className="flex gap-2 items-center">
                                <FontAwesomeIcon icon={faCalendarDay} className="w-4" />
                                <time dateTime={data.date_created}>{dateCreated}</time>
                            </div>
                        </div>
                    </header>
                    <hr className="my-6" />
                    <Markdown className="prose dark:prose-invert">{data.content}</Markdown>
                </div>
            </article>
        </main>
    );
}

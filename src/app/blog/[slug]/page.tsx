import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Markdown from "react-markdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faIcons, faCalendarDay } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { apiGet, ApiError } from "@/lib/api";
import { categoryPath } from "@/modules/blog/api";
import { plainText } from "@/modules/blog/plain-text";
import { sources } from "@/modules/blog/sources";
import { Source } from "@/modules/blog/types";
import Paper from "./Paper";

type Article = {
    id: string;
    active: boolean;
    category: string;
    content: string;
    date_created: string;
    image: string;
    slug: string;
    title: string;
    source: Source;
    /** The original, for posts copied from Medium or DEV. */
    source_url: string;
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

// The post's opening, cut at a word near 160 characters.
function excerpt(markdown: string) {
    const text = plainText(markdown);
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
        // Copies point search engines to the original.
        alternates: { canonical: article.source_url || url },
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
    // It means a day, so not in the server's or visitor's time zone.
    const date = new Date(data.date_created);
    const dateCreated = `${date.getUTCDate()}-${date.getUTCMonth() + 1}-${date.getUTCFullYear()}`;
    const source = sources[data.source];
    return (
        <Paper as="article">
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
                        <Link href={categoryPath(data.category)} className="flex gap-2 items-center">
                            <FontAwesomeIcon icon={faIcons} className="w-4" />
                            <p>{data.category}</p>
                        </Link>
                        <div className="flex gap-2 items-center">
                            <FontAwesomeIcon icon={faCalendarDay} className="w-4" />
                            <time dateTime={data.date_created}>{dateCreated}</time>
                        </div>
                        {source && data.source_url && (
                            <a
                                href={data.source_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex gap-2 items-center"
                            >
                                <FontAwesomeIcon icon={source.icon} className="w-4" />
                                <span className="underline">Read on {source.name}</span>
                                <ExternalLink aria-hidden className="h-3 w-3" />
                            </a>
                        )}
                    </div>
                </header>
                <hr className="my-6" />
                <Markdown className="prose dark:prose-invert">{data.content}</Markdown>
            </div>
        </Paper>
    );
}

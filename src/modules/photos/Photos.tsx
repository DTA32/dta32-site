import Link from "next/link";
import Heading from "@/components/Heading";
import { cached, prerenderData } from "@/lib/prerender";
import { cn } from "@/lib/utils";
import { fetchPhotos } from "./api";
import PhotosClient from "./PhotosClient";
import styles from "./Photos.module.css";

type PhotosProps = {
    className?: string;
    /** Inside a LazySection: load the photos and background only once scrolled to. */
    lazy?: boolean;
};

export default async function Photos({ className, lazy = false }: PhotosProps) {
    const initial = lazy ? undefined : await prerenderData(() => fetchPhotos(1, cached));

    return (
        <section
            aria-labelledby="photos-heading"
            className={cn(styles.wall, "flex min-h-screen flex-col gap-8 py-12 md:gap-10", className)}
        >
            <header className="flex flex-col gap-2 px-8 text-center">
                <Heading id="photos-heading" className="text-4xl">
                    <Link href="/photos">Photos</Link>
                </Heading>
                <p className="text-xl">places, people, landscapes, memories, and random things.</p>
            </header>
            <PhotosClient initial={initial} />
        </section>
    );
}

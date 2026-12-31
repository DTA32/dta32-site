"use client";
import AsyncWidget from "@/components/AsyncWidget";
import WidgetError from "@/components/WidgetError";
import { fetchPhotos } from "./api";
import Clotheslines from "./Clotheslines";
import PhotosSkeleton from "./skeleton";
import { Photo } from "./types";

const load = () => fetchPhotos(1);

export default function PhotosClient({ initial }: { initial?: Photo[] }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<PhotosSkeleton />}
            error={(retry) => <WidgetError message="Couldn't load my photos" onRetry={retry} />}
        >
            {(photos) =>
                photos.length === 0 ? (
                    <p className="py-16 text-center text-xl">No photos yet</p>
                ) : (
                    <Clotheslines first={photos} />
                )
            }
        </AsyncWidget>
    );
}

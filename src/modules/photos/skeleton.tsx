import Line from "./Line";

const photos = Array.from({ length: 8 }, (_, i) => ({ id: String(i), image: "", caption: "", taken_on: null }));

export default function PhotosSkeleton() {
    return (
        <div role="status" aria-label="Loading photos" className="flex animate-pulse flex-col gap-2 overflow-hidden md:gap-5">
            <Line photos={photos} />
            <Line photos={photos} second />
        </div>
    );
}

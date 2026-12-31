export default function ContactSkeleton() {
    return (
        <div role="status" aria-label="Loading contacts" className="flex flex-wrap max-w-2xl justify-center gap-x-[19px] gap-y-6 md:gap-12">
            {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="w-24 h-24 rounded-2xl border border-gray-400/50 bg-white/10 animate-pulse" />
            ))}
        </div>
    );
}

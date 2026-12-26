import { apiGet } from "@/lib/api";
import { Comic_Neue } from "next/font/google";
const comicNeue = Comic_Neue({ subsets: ["latin"], weight: "400" });

// Server Component: fetched per request (cached 60 s).

// Stable pseudo-random numbers in [0, 1) per quote. Math.random() during render gave the server and
// the browser different positions (hydration mismatch) and breaks React's purity rules.
function seeded(seed: string) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return () => {
        h = Math.imul(h ^ (h >>> 15), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

function placement(quote: string, index: number) {
    const rand = seeded(`${index}:${quote}`);
    const top = 5 + rand() * 90;
    const left = 5 + rand() * 90;
    const sign = rand() > 0.5 ? "-" : "";
    const angle = rand() * 30;
    return { top: `${top}%`, left: `${left}%`, transform: `translate(-50%, -50%) rotate(${sign}${angle}deg)` };
}
export default async function QuotesGraffiti() {
    const articles = await apiGet<string[]>("/v3/quotes", { next: { revalidate: 60 } }).catch(() => [] as string[]);
    if (articles.length === 0) return <></>;
    return (
        <div aria-hidden className={`${comicNeue.className} absolute inset-0 z-0 top-0 left-0 opacity-30 blur-[1px] flex flex-col select-none pointer-events-none w-full overflow-clip h-full break-words md:text-lg`}>
            {
                articles.map((quote, index) => (
                    <p
                        key={index}
                        className="m-0 p-0"
                        style={{
                            position: "absolute",
                            ...placement(quote, index),
                            whiteSpace: "nowrap",
                        }}
                    >
                        {quote}
                    </p>
                    )
                )
            }
        </div>
    );
}

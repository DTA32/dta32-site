// `next start` or the host refreshing a cached page, as opposed to `next build` or `next dev`.
const isLiveRefresh = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";

/** Fetch options for data rendered into a cached page: refetched at most every 60 s. */
export const cached: RequestInit = { next: { revalidate: 60 } };

/** Loads data for the server render. Undefined means "not available": the browser then loads it instead. */
export async function prerenderData<T>(load: () => Promise<T>): Promise<T | undefined> {
    try {
        return await load();
    } catch (error) {
        // Throwing makes Next.js keep the last good page; rendering without the data would replace it.
        if (isLiveRefresh) throw error;
        // There is no earlier page to keep, and an API outage shouldn't block a deploy.
        return undefined;
    }
}

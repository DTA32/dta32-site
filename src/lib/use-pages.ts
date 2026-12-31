import { useCallback, useMemo, useRef, useState } from "react";

/**
 * Endless lists: `first` is page 1, and each `loadMore` appends the next one, until a page comes back
 * shorter than `size`. `fetchPage` must be stable between renders.
 */
export function usePages<T extends { id: string }>(first: T[], size: number, fetchPage: (page: number) => Promise<T[]>) {
    const [rest, setRest] = useState<T[]>([]);
    const [ended, setEnded] = useState(false);
    const next = useRef(2);
    const busy = useRef(false);
    const hasMore = !ended && first.length === size;

    const loadMore = useCallback(async () => {
        if (busy.current || !hasMore) return;
        busy.current = true;
        try {
            const page = await fetchPage(next.current);
            next.current++;
            setRest((items) => [...items, ...page]);
            if (page.length < size) setEnded(true);
        } catch {
            // The next scroll tries again.
        } finally {
            busy.current = false;
        }
    }, [fetchPage, hasMore, size]);

    // Something added in the meantime shifts the pages, so an item can come twice.
    const items = useMemo(() => Array.from(new Map([...first, ...rest].map((item) => [item.id, item])).values()), [first, rest]);
    return { items, hasMore, loadMore };
}

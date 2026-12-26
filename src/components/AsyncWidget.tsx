"use client";
import { ReactNode, Suspense, use, useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useIsClient } from "@/lib/use-is-client";

type LoaderProps<T> = {
    load: () => Promise<T>;
    skeleton: ReactNode;
    error: (retry: () => void) => ReactNode;
    children: (data: T) => ReactNode;
};

type AsyncWidgetProps<T> = LoaderProps<T> & {
    /** Data from the server render, if it had any. */
    initial?: T;
    /** Whether `initial` may stay on screen when refreshing it fails. */
    keepStale?: boolean;
};

/**
 * With `initial`: shows it at once (so it's in the HTML), then swaps in fresh data from the browser.
 * Without: skeleton while the browser loads the data, error UI with a working retry if that fails.
 */
export default function AsyncWidget<T>({ initial, keepStale = true, ...loader }: AsyncWidgetProps<T>) {
    const isClient = useIsClient();
    const { load, children } = loader;
    const [data, setData] = useState(initial);
    const hasInitial = initial !== undefined;

    useEffect(() => {
        if (!hasInitial) return;
        let active = true;
        load().then(
            (fresh) => active && setData(fresh),
            () => active && !keepStale && setData(undefined),
        );
        return () => {
            active = false;
        };
    }, [hasInitial, keepStale, load]);

    if (data !== undefined) return children(data);
    // The loader fetches as soon as it renders, so the server only gets the skeleton.
    return isClient ? <Loader {...loader} /> : loader.skeleton;
}

function Loader<T>({ load, skeleton, error, children }: LoaderProps<T>) {
    // Kept above the boundaries, so the promise survives suspending and failing.
    const [promise, setPromise] = useState(load);

    return (
        <ErrorBoundary resetKeys={[promise]} fallbackRender={() => error(() => setPromise(load()))}>
            <Suspense fallback={skeleton}>
                <Resolved promise={promise}>{children}</Resolved>
            </Suspense>
        </ErrorBoundary>
    );
}

function Resolved<T>({ promise, children }: { promise: Promise<T>; children: (data: T) => ReactNode }) {
    return children(use(promise));
}

"use client";
import { ReactNode, Suspense, use, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

type AsyncWidgetProps<T> = {
    load: () => Promise<T>;
    skeleton: ReactNode;
    error: (retry: () => void) => ReactNode;
    children: (data: T) => ReactNode;
};

function Resolved<T>({ promise, children }: { promise: Promise<T>; children: (data: T) => ReactNode }) {
    return children(use(promise));
}

/**
 * Fetches when it mounts: skeleton while loading, error UI with a working retry if it fails.
 * Only render it client-side (dynamic with ssr: false), or the server would run the fetch too.
 */
export default function AsyncWidget<T>({ load, skeleton, error, children }: AsyncWidgetProps<T>) {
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

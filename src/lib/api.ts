// Every route lives on dta32-site-backend (https://api.dta32.my.id). Bodies are {data, message};
// success or failure is the HTTP status code.
export const apiURL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.dta32.my.id";

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${apiURL}${path}`, init);
    const body = await res.json().catch(() => null);
    if (!res.ok) throw new ApiError(res.status, body?.message ?? `HTTP ${res.status}`);
    return body.data as T;
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * "21 Dec 2026". The API's dates mean a day, not a moment, so they're read in UTC. Not Intl: its
 * month names differ between versions, and the server and browser have to agree.
 */
export function formatDay(iso: string) {
    const date = new Date(iso);
    return `${date.getUTCDate()} ${months[date.getUTCMonth()].slice(0, 3)} ${date.getUTCFullYear()}`;
}

/** "December 2026" */
export function monthOf(iso: string) {
    const date = new Date(iso);
    return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

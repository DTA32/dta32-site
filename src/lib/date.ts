const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "21 Dec 2026". The API's dates mean a day, not a moment, so they're read in UTC. Not Intl: its
 * month names differ between versions, and the server and browser have to agree.
 */
export function formatDay(iso: string) {
    const date = new Date(iso);
    return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

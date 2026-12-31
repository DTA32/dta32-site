export interface Photo {
    id: string;
    /** Empty when it's missing. */
    image: string;
    caption: string;
    taken_on: string | null;
}

/** Sits on the bottom edge of the nearest positioned ancestor. */
export default function Footer() {
    return (
        <footer className="absolute bottom-0 left-0 w-full h-8 text-white/50 flex justify-between items-end p-2">
            <a target="_blank" href="https://mraditya.my.id">
                <small>also check my portfolio web</small>
            </a>
            <small>&copy; 2026 DTA32</small>
        </footer>
    );
}

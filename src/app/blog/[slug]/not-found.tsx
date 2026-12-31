import Paper from "./Paper";

export default function NotFound() {
    return (
        <Paper>
            <div>
                <div className="bg-gray-500 h-[240px] rounded-t-md w-full"></div>
                <div className="flex flex-col p-4 justify-center items-center gap-2">
                    <h1 className="font-semibold text-3xl mb-2">Article not found</h1>
                    <p>
                        maybe slug for that article changed or you&apos;re trying to search for something that
                        doesn&apos;t exist <small>(her feelings for you, for example)</small>
                    </p>
                </div>
            </div>
        </Paper>
    );
}

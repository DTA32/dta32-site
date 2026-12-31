"use client";
import Paper from "./Paper";

export default function Error({ error }: { error: Error }) {
    return (
        <Paper>
            <div>
                <div className="bg-gray-400 h-[240px] rounded-t-md w-full"></div>
                <div className="flex flex-col p-4 justify-center items-center gap-2">
                    <h1 className="font-semibold text-3xl mb-2">Error</h1>
                    <p>Error in retrieving article data</p>
                    {error.message && <p className="text-sm">Detail: {error.message}</p>}
                </div>
            </div>
        </Paper>
    );
}

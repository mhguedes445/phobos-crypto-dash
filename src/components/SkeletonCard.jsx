export default function SkeletonCard() {
    return (
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 animate-pulse">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800" />
                <div className="flex-1 space-y-2">
                    <div className="h-3 w-24 bg-gray-200 dark:bg-gray-800 rounded" />
                    <div className="h-2 w-12 bg-gray-200 dark:bg-gray-800 rounded" />
                </div>
            </div>
            <div className="h-6 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-2" />
            <div className="h-3 w-40 bg-gray-200 dark:bg-gray-800 rounded" />
        </div>
    );
}
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";

export default function Header({ query, onQuery, theme, onToggle }) {
    return (
        <header className="sticky top-0 z-10 backdrop-blur bg-white/70 dark:bg-gray-950/70 border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
                <h1 className="text-xl font-bold tracking-tight">
                    🪙 <span className="text-purple-800">Phobos's</span> CryptoDash
                </h1>
                <div className="flex-1" />
                <SearchBar value={query} onChange={onQuery} />
                <ThemeToggle theme={theme} onToggle={onToggle} />
            </div>
        </header>
    );
}
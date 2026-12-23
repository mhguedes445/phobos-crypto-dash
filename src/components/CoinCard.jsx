import { formatCurrency, formatPercent, formatCompact } from "../utils/format";

export default function CoinCard({ coin, onClick }) {
    const hasChange = coin.price_change_percentage_24h !== null && coin.price_change_percentage_24h !== undefined;
    const positive = hasChange && coin.price_change_percentage_24h >= 0;
    return (
        <button
            onClick={() => onClick(coin)}
            className="text-left p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-purple-800 hover:shadow-lg transition-all"
        >
            <div className="flex items-center gap-3 mb-3">
                <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                <div className="min-w-0">
                    <p className="font-semibold truncate">{coin.name}</p>
                    <p className="text-xs uppercase text-gray-500">{coin.symbol}</p>
                </div>
                <span
                className={`ml-auto text-xs font-semibold px-2 py-1 rounded-full ${
                !hasChange
                    ? "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                    : positive
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400"
            }`}
                >
                {formatPercent(coin.price_change_percentage_24h)}
            </span>
            </div>

            <p className="text-2xl font-bold mb-1">{formatCurrency(coin.current_price)}</p>

            <div className="text-xs text-gray-500 flex gap-4">
                <span>Mcap: {formatCompact(coin.market_cap)}</span>
                <span>Vol: {formatCompact(coin.total_volume)}</span>
            </div>
        </button>
    );
}
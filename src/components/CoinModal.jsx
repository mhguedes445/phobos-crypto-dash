import { useEffect, useState } from "react";
import { fetchCoinHistory } from "../services/coingecko";
import PriceChart from "./PriceChart";

const RANGES = [
    { label: "24h", days: 1 },
    { label: "7d", days: 7 },
    { label: "30d", days: 30 },
    { label: "1y", days: 365 },
];

export default function CoinModal({ coin, onClose }) {
    const [range, setRange] = useState(7);
    const [history, setHistory] = useState(null);

    useEffect(() => {
        let active = true;
        fetchCoinHistory(coin.id, range).then((data) => {
            if (active) setHistory({ coinId: coin.id, range, data });
        });
        return () => {
            active = false;
        };
    }, [coin.id, range]);

    const data = history?.coinId === coin.id && history?.range === range ? history.data : null;

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-2xl dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-3 mb-4">
                    <img src={coin.image} className="w-10 h-10" alt={coin.name} />
                    <div>
                        <h2 className="text-xl font-bold">{coin.name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 uppercase">{coin.symbol}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-auto text-2xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex gap-2 mb-4">
                    {RANGES.map((r) => (
                        <button
                            key={r.days}
                            onClick={() => setRange(r.days)}
                            className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                                range === r.days
                                    ? "bg-purple-800 text-white"
                                    : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                            }`}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>

                {data ? (
                    <PriceChart data={data} />
                ) : (
                    <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
                        Carregando gráfico...
                    </div>
                )}
            </div>
        </div>
    );
}
import { useCallback, useEffect, useState } from "react";
import { fetchTopCoins } from "../services/coingecko.js";

export function useCoins(intervalMs = 60000) {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const load = useCallback(async () => {
        try {
            setError(null);
            const data = await fetchTopCoins(20);
            setCoins(data);
        } catch {
            setError("Falha ao carregar dados. Tente novamente em instantes.")
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const initialLoad = setTimeout(load, 0);
        const id = setInterval(load, intervalMs);
        return () => {
            clearTimeout(initialLoad);
            clearInterval(id);
        };
    }, [load, intervalMs]);

    return { coins, loading, error, reload: load };
}
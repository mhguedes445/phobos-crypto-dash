import axios from "axios";

const api = axios.create({
    baseURL: "https://api.coingecko.com/api/v3",
});

const SEARCH_CACHE_TTL_MS = 60_000;
const searchCache = new Map();

export async function fetchTopCoins(perPage = 20) {
    const { data } = await api.get("/coins/markets", {
        params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: perPage,
            page: 1,
            sparkline: true,
            price_change_percentage: "24h",
        },
    });
    return data;
}

export async function searchCoins(query, signal) {
    const normalizedQuery = query.trim().toLowerCase();
    const cached = searchCache.get(normalizedQuery);
    if (cached && Date.now() - cached.cachedAt < SEARCH_CACHE_TTL_MS) {
        return cached.coins;
    }

    const { data: searchResults } = await api.get("/search", {
        params: { query: normalizedQuery },
        signal,
    });
    const ids = searchResults.coins.map((coin) => coin.id);

    if (ids.length === 0) {
        searchCache.set(normalizedQuery, { coins: [], cachedAt: Date.now() });
        return [];
    }

    const { data } = await api.get("/coins/markets", {
        params: {
            vs_currency: "usd",
            ids: ids.join(","),
            sparkline: true,
            price_change_percentage: "24h",
        },
        signal,
    });
    searchCache.set(normalizedQuery, { coins: data, cachedAt: Date.now() });
    return data;
}

export async function fetchCoinHistory(id, days = 7) {
    const { data } = await api.get(`/coins/${id}/market_chart`, {
        params: { vs_currency: "usd", days },
    });
    // retorna [{ timestamp, price }, ...]
    return data.prices.map(([t, p]) => ({ time: t, price: p }));
}
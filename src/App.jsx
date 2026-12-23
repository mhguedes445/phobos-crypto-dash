import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CoinCard from "./components/CoinCard";
import CoinModal from "./components/CoinModal";
import SkeletonCard from "./components/SkeletonCard";
import { useCoins } from "./hooks/useCoins";
import { useTheme } from "./hooks/useTheme";
import { searchCoins } from "./services/coingecko";

const SEARCH_DEBOUNCE_MS = 700;

export default function App() {
  const { theme, toggle } = useTheme();
  const { coins, loading, error, reload } = useCoins();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [searchAttempt, setSearchAttempt] = useState(0);
  const [search, setSearch] = useState({ query: "", attempt: 0, coins: [], error: null });

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) return;

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      try {
        const results = await searchCoins(term, controller.signal);
        if (controller.signal.aborted) return;
        setSearch({ query: term, attempt: searchAttempt, coins: results, error: null });
      } catch {
        if (!controller.signal.aborted) {
          setSearch({
            query: term,
            attempt: searchAttempt,
            coins: [],
            error: "Falha ao pesquisar moedas. Tente novamente em instantes.",
          });
        }
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, searchAttempt]);

  const term = query.trim();
  const canSearch = term.length >= 2;
  const activeSearch = search.query === term && search.attempt === searchAttempt ? search : null;
  const displayedCoins = term ? (canSearch ? activeSearch?.coins ?? [] : []) : coins;
  const displayedLoading = term ? canSearch && !activeSearch : loading;
  const displayedError = canSearch ? activeSearch?.error : term ? null : error;

  return (
      <div className="flex min-h-screen flex-col">
        <Header query={query} onQuery={setQuery} theme={theme} onToggle={toggle} />

        <main className="max-w-6xl mx-auto w-full flex-1 px-4 py-6">
          {displayedError && (
              <div className="mb-4 p-3 rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400 flex items-center justify-between">
                <span>{displayedError}</span>
                {term ? (
                  <button onClick={() => setSearchAttempt((attempt) => attempt + 1)} className="underline font-medium">Tentar novamente</button>
                ) : (
                  <button onClick={reload} className="underline font-medium">Tentar novamente</button>
                )}
              </div>
          )}

          {!term && <p className="text-center text-gray-500 mb-4">Exibindo as Top 20 moedas na CoinGecko. Você pode buscar por moedas específicas na parte superior do painel.</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {displayedLoading
                ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
                : displayedCoins.map((coin) => (
                    <CoinCard key={coin.id} coin={coin} onClick={setSelected} />
                ))}
          </div>

          {!displayedLoading && displayedCoins.length === 0 && !displayedError && (
              <p className="text-center text-gray-500 mt-10">
                {term.length === 1
                    ? "Digite pelo menos 2 caracteres para pesquisar."
                    : `Nenhuma moeda encontrada para "${query}".`}
              </p>
          )}
        </main>

        <Footer />

        {selected && <CoinModal coin={selected} onClose={() => setSelected(null)} />}
      </div>
  );
}
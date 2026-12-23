export const formatCurrency = (v) => {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: v < 1 ? 6 : 2,
    }).format(v);
};

export const formatCompact = (v) => {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 2,
    }).format(v);
};

export const formatPercent = (v) => {
    if (v === null || v === undefined || Number.isNaN(v)) return "N/A";
    return `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`;
};
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
} from "recharts";
import { formatCurrency } from "../utils/format";

export default function PriceChart({ data }) {
    return (
        <div className="h-64">
            <ResponsiveContainer>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b63f1" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#8b63f1" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="time"
                        tickFormatter={(t) =>
                            new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
                        }
                        stroke="#94a3b8"
                        fontSize={12}
                    />
                    <YAxis
                        domain={["auto", "auto"]}
                        tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`}
                        stroke="#94a3b8"
                        fontSize={12}
                    />
                    <Tooltip
                        formatter={(v) => formatCurrency(v)}
                        labelFormatter={(t) => new Date(t).toLocaleString("pt-BR")}
                        contentStyle={{
                            backgroundColor: "var(--chart-tooltip-bg)",
                            borderColor: "var(--chart-tooltip-border)",
                            borderRadius: "0.5rem",
                        }}
                        labelStyle={{ color: "var(--chart-tooltip-text)" }}
                        itemStyle={{ color: "#8b63f1" }}
                    />
                    <Area type="monotone" dataKey="price" stroke="#6366f1" fill="url(#grad)" strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
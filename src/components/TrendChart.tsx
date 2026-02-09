import { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { monthlyTrends, monthNames } from "@/data/aqiData";

const cityColors: Record<string, string> = {
  Patiala: "hsl(170, 60%, 45%)",
  Ludhiana: "hsl(40, 90%, 55%)",
  Bathinda: "hsl(0, 72%, 55%)",
};

const TrendChart = () => {
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");

  const chartData = useMemo(() => {
    const filtered = selectedYear === "all" ? monthlyTrends : monthlyTrends.filter((d) => d.year === selectedYear);
    const cities = ["Patiala", "Ludhiana", "Bathinda"];

    if (selectedYear === "all") {
      // Monthly average across all years
      return Array.from({ length: 12 }, (_, i) => {
        const month = i + 1;
        const row: Record<string, string | number> = { month: monthNames[i] };
        cities.forEach((city) => {
          const cityData = filtered.filter((d) => d.city === city && d.month === month);
          row[city] = cityData.length ? Math.round(cityData.reduce((s, d) => s + d.avgAQI, 0) / cityData.length) : 0;
        });
        return row;
      });
    }

    return Array.from({ length: 12 }, (_, i) => {
      const month = i + 1;
      const row: Record<string, string | number> = { month: monthNames[i] };
      cities.forEach((city) => {
        const d = filtered.find((d) => d.city === city && d.month === month);
        row[city] = d ? Math.round(d.avgAQI) : 0;
      });
      return row;
    });
  }, [selectedYear]);

  return (
    <section className="container mx-auto px-6 py-16">
      <div className="flex flex-wrap items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">AQI Trends</h2>
          <p className="text-muted-foreground">Monthly average AQI by city</p>
        </div>
        <div className="flex gap-2">
          {(["all", 2021, 2022, 2023] as const).map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedYear === year
                  ? "bg-primary text-primary-foreground"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {year === "all" ? "All Years" : year}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
            <XAxis dataKey="month" stroke="hsl(210, 10%, 55%)" fontSize={12} />
            <YAxis stroke="hsl(210, 10%, 55%)" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(210, 20%, 12%)",
                border: "1px solid hsl(210, 15%, 22%)",
                borderRadius: "8px",
                color: "hsl(180, 15%, 90%)",
              }}
            />
            <Legend />
            {Object.entries(cityColors).map(([city, color]) => (
              <Line
                key={city}
                type="monotone"
                dataKey={city}
                stroke={color}
                strokeWidth={2.5}
                dot={{ r: 4, fill: color }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default TrendChart;

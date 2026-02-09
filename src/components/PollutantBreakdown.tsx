import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { monthlyTrends, monthNames } from "@/data/aqiData";

const pollutants = [
  { key: "avgPM25", label: "PM2.5", color: "hsl(0, 72%, 55%)", unit: "µg/m³" },
  { key: "avgPM10", label: "PM10", color: "hsl(25, 95%, 53%)", unit: "µg/m³" },
  { key: "avgNO2", label: "NO₂", color: "hsl(45, 93%, 55%)", unit: "µg/m³" },
  { key: "avgSO2", label: "SO₂", color: "hsl(170, 60%, 45%)", unit: "µg/m³" },
  { key: "avgCO", label: "CO", color: "hsl(210, 50%, 55%)", unit: "mg/m³" },
  { key: "avgO3", label: "O₃", color: "hsl(280, 50%, 55%)", unit: "µg/m³" },
] as const;

const PollutantBreakdown = () => {
  const [selectedCity, setSelectedCity] = useState("Patiala");

  const chartData = useMemo(() => {
    return monthNames.map((name, i) => {
      const monthData = monthlyTrends.filter((d) => d.city === selectedCity && d.month === i + 1);
      const avg = (key: string) =>
        monthData.length
          ? Math.round((monthData.reduce((s, d) => s + (d as any)[key], 0) / monthData.length) * 10) / 10
          : 0;

      return {
        month: name,
        ...Object.fromEntries(pollutants.map((p) => [p.key, avg(p.key)])),
      };
    });
  }, [selectedCity]);

  // Average pollutant values for the summary cards
  const avgValues = useMemo(() => {
    const cityData = monthlyTrends.filter((d) => d.city === selectedCity);
    return pollutants.map((p) => ({
      ...p,
      value: Math.round((cityData.reduce((s, d) => s + (d as any)[p.key], 0) / cityData.length) * 10) / 10,
    }));
  }, [selectedCity]);

  return (
    <section className="container mx-auto px-6 py-16">
      <div className="flex flex-wrap items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Pollutant Breakdown</h2>
          <p className="text-muted-foreground">Monthly average concentrations by pollutant</p>
        </div>
        <div className="flex gap-2">
          {["Patiala", "Ludhiana", "Bathinda"].map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCity === city
                  ? "bg-primary text-primary-foreground"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Pollutant summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {avgValues.map((p) => (
          <div key={p.key} className="glass-card p-4 text-center">
            <div className="text-xs text-muted-foreground mb-1">{p.label}</div>
            <div className="text-2xl font-bold font-mono" style={{ color: p.color }}>
              {p.value}
            </div>
            <div className="text-xs text-muted-foreground">{p.unit}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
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
            <Bar dataKey="avgPM25" name="PM2.5" stackId="a" fill={pollutants[0].color} radius={[0, 0, 0, 0]} />
            <Bar dataKey="avgNO2" name="NO₂" stackId="a" fill={pollutants[2].color} radius={[0, 0, 0, 0]} />
            <Bar dataKey="avgSO2" name="SO₂" stackId="a" fill={pollutants[3].color} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default PollutantBreakdown;

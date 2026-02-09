import { bucketDistribution } from "@/data/aqiData";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const scale = [
  { range: "0–50", label: "Good", color: "hsl(142, 71%, 45%)", impact: "Minimal impact" },
  { range: "51–100", label: "Satisfactory", color: "hsl(82, 65%, 50%)", impact: "Minor breathing discomfort" },
  { range: "101–200", label: "Moderate", color: "hsl(45, 93%, 55%)", impact: "Breathing discomfort for sensitive" },
  { range: "201–300", label: "Poor", color: "hsl(25, 95%, 53%)", impact: "Breathing discomfort for most" },
  { range: "301–400", label: "Very Poor", color: "hsl(0, 72%, 51%)", impact: "Respiratory illness on prolonged exposure" },
  { range: "401–500", label: "Severe", color: "hsl(330, 65%, 35%)", impact: "Serious health effects" },
];

const AQIScale = () => {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-foreground mb-2">AQI Scale & Distribution</h2>
      <p className="text-muted-foreground mb-10">Indian National AQI classification and dataset distribution</p>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Scale */}
        <div className="space-y-3">
          {scale.map((s) => (
            <div key={s.label} className="flex items-center gap-4 glass-card p-4">
              <div className="w-3 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{s.label}</span>
                  <span className="text-xs font-mono text-muted-foreground">{s.range}</span>
                </div>
                <p className="text-sm text-muted-foreground">{s.impact}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pie chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Dataset Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={bucketDistribution}
                dataKey="percentage"
                nameKey="bucket"
                cx="50%"
                cy="50%"
                outerRadius={110}
                innerRadius={60}
                paddingAngle={2}
                label={({ bucket, percentage }) => `${bucket} ${percentage}%`}
                labelLine={false}
              >
                {bucketDistribution.map((entry) => (
                  <Cell key={entry.bucket} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(210, 20%, 12%)",
                  border: "1px solid hsl(210, 15%, 22%)",
                  borderRadius: "8px",
                  color: "hsl(180, 15%, 90%)",
                }}
                formatter={(value: number, name: string) => [`${value}%`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {bucketDistribution.map((b) => (
              <div key={b.bucket} className="text-center">
                <div className="text-xs text-muted-foreground">{b.bucket}</div>
                <div className="text-sm font-mono font-semibold" style={{ color: b.color }}>
                  {b.count.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AQIScale;

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend, PieChart, Pie } from "recharts";
import { TrendingDown, TrendingUp, DollarSign, Heart, Shield, BarChart3 } from "lucide-react";

// Intervention impact data
const interventionImpact = [
  { policy: "Factory Shutdown", days: 3, aqiBefore: 420, aqiAfter: 310, delta: -110, cost: "₹8 Cr", color: "hsl(0, 72%, 55%)" },
  { policy: "Stubble Ban", days: 15, aqiBefore: 385, aqiAfter: 280, delta: -105, cost: "₹3 Cr", color: "hsl(25, 95%, 53%)" },
  { policy: "Rain (Natural)", days: 1, aqiBefore: 285, aqiAfter: 180, delta: -105, cost: "₹0", color: "hsl(210, 50%, 55%)" },
  { policy: "Odd-Even", days: 7, aqiBefore: 310, aqiAfter: 285, delta: -25, cost: "₹2 Cr", color: "hsl(45, 93%, 55%)" },
  { policy: "Tree Plantation", days: 30, aqiBefore: 300, aqiAfter: 285, delta: -15, cost: "₹5 Cr", color: "hsl(142, 71%, 45%)" },
  { policy: "Anti-Smog Guns", days: 5, aqiBefore: 350, aqiAfter: 320, delta: -30, cost: "₹1.5 Cr", color: "hsl(280, 50%, 55%)" },
];

// Cost-Benefit ROI
const costBenefit = [
  { policy: "Odd-Even", cost: 2, aqiDrop: 25, roi: 7.5, color: "hsl(45, 93%, 55%)" },
  { policy: "Stubble Ban", cost: 3, aqiDrop: 105, roi: 8.5, color: "hsl(25, 95%, 53%)" },
  { policy: "Factory Ban", cost: 8, aqiDrop: 110, roi: 6.2, color: "hsl(0, 72%, 55%)" },
  { policy: "Green Belt", cost: 5, aqiDrop: 20, roi: 4.0, color: "hsl(142, 71%, 45%)" },
  { policy: "Smog Guns", cost: 1.5, aqiDrop: 30, roi: 5.0, color: "hsl(280, 50%, 55%)" },
];

// Agent 3 learning history
const learningHistory = Array.from({ length: 30 }, (_, i) => ({
  episode: i + 1,
  falsePositives: Math.max(2, Math.round(25 * Math.exp(-i * 0.08) + Math.random() * 3)),
  correctAlerts: Math.min(95, Math.round(60 + (35 * (1 - Math.exp(-i * 0.1))) + Math.random() * 3)),
  costEfficiency: Math.min(92, Math.round(40 + (52 * (1 - Math.exp(-i * 0.07))) + Math.random() * 4)),
}));

// Health impact
const healthImpact = [
  { metric: "Respiratory Cases Prevented", value: "12,400", change: "+35%", icon: Heart, color: "hsl(0, 72%, 55%)" },
  { metric: "School Days Saved", value: "45,000", change: "+28%", icon: Shield, color: "hsl(45, 93%, 55%)" },
  { metric: "Cost Savings (Health)", value: "₹450 Cr", change: "+42%", icon: DollarSign, color: "hsl(142, 71%, 45%)" },
  { metric: "Alert Response Time", value: "< 2 hrs", change: "-65%", icon: TrendingDown, color: "hsl(170, 60%, 45%)" },
];

// Seasonal performance
const seasonalPerformance = [
  { month: "Jan", accuracy: 92, alerts: 8, falsePos: 2 },
  { month: "Feb", accuracy: 94, alerts: 5, falsePos: 1 },
  { month: "Mar", accuracy: 95, alerts: 3, falsePos: 0 },
  { month: "Apr", accuracy: 96, alerts: 2, falsePos: 0 },
  { month: "May", accuracy: 97, alerts: 1, falsePos: 0 },
  { month: "Jun", accuracy: 97, alerts: 1, falsePos: 0 },
  { month: "Jul", accuracy: 96, alerts: 2, falsePos: 0 },
  { month: "Aug", accuracy: 95, alerts: 2, falsePos: 1 },
  { month: "Sep", accuracy: 93, alerts: 6, falsePos: 1 },
  { month: "Oct", accuracy: 88, alerts: 25, falsePos: 5 },
  { month: "Nov", accuracy: 85, alerts: 35, falsePos: 8 },
  { month: "Dec", accuracy: 90, alerts: 15, falsePos: 3 },
];

const ImpactAnalysis = () => {
  const [view, setView] = useState<"impact" | "learning" | "health">("impact");

  return (
    <section className="container mx-auto px-6 py-16" id="impact">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <BarChart3 className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Performance Analytics</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Impact <span className="text-gradient">Analysis Dashboard</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Intervention outcomes, Agent 3 learning curves, and health impact metrics — data-driven policy optimization
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex justify-center gap-2 mb-10">
        {[
          { key: "impact" as const, label: "Policy Impact" },
          { key: "learning" as const, label: "Agent Learning" },
          { key: "health" as const, label: "Health Outcomes" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setView(key)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              view === key ? "bg-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Impact View */}
      {view === "impact" && (
        <div className="space-y-6 animate-fade-up">
          {/* Intervention Impact Table */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Intervention Impact Analysis (Last 30 Days)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-3 text-muted-foreground">Policy</th>
                    <th className="text-center py-3 px-3 text-muted-foreground">Days</th>
                    <th className="text-center py-3 px-3 text-muted-foreground">Before</th>
                    <th className="text-center py-3 px-3 text-muted-foreground">After</th>
                    <th className="text-center py-3 px-3 text-muted-foreground">Δ AQI</th>
                    <th className="text-center py-3 px-3 text-muted-foreground">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {interventionImpact.map((row) => (
                    <tr key={row.policy} className="border-b border-border/30 hover:bg-secondary/20">
                      <td className="py-3 px-3 font-semibold" style={{ color: row.color }}>{row.policy}</td>
                      <td className="py-3 px-3 text-center font-mono text-foreground">{row.days}</td>
                      <td className="py-3 px-3 text-center font-mono text-muted-foreground">{row.aqiBefore}</td>
                      <td className="py-3 px-3 text-center font-mono text-foreground">{row.aqiAfter}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-primary">{row.delta}</td>
                      <td className="py-3 px-3 text-center font-mono text-muted-foreground">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-primary">
              <Shield className="w-3.5 h-3.5" />
              Best Policy Combo: Stubble enforcement + Factory ban (combined -215 AQI)
            </div>
          </div>

          {/* Cost-Benefit Chart */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">AQI Reduction by Policy</h3>
              <p className="text-xs text-muted-foreground mb-4">Higher bar = more effective intervention</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={interventionImpact}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="policy" stroke="hsl(210, 10%, 55%)" fontSize={10} angle={-20} textAnchor="end" height={50} />
                  <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Bar dataKey="delta" name="AQI Change" radius={[4, 4, 0, 0]}>
                    {interventionImpact.map((d, i) => (
                      <Cell key={i} fill={d.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Cost-Benefit ROI</h3>
              <p className="text-xs text-muted-foreground mb-4">Agent 3 prioritizes highest ROI policies first</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={costBenefit} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis type="number" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis type="category" dataKey="policy" stroke="hsl(210, 10%, 55%)" fontSize={10} width={90} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Bar dataKey="roi" name="ROI Factor" radius={[0, 4, 4, 0]}>
                    {costBenefit.map((d, i) => (
                      <Cell key={i} fill={d.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Learning View */}
      {view === "learning" && (
        <div className="space-y-6 animate-fade-up">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Agent 3 Learning Curve</h3>
              <p className="text-xs text-muted-foreground mb-4">False positives decrease as agent learns from outcomes</p>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={learningHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="episode" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Legend />
                  <Line type="monotone" dataKey="correctAlerts" name="Correct Alerts %" stroke="hsl(142, 71%, 45%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="costEfficiency" name="Cost Efficiency %" stroke="hsl(170, 60%, 45%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="falsePositives" name="False Positives" stroke="hsl(0, 72%, 55%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Seasonal Alert Performance</h3>
              <p className="text-xs text-muted-foreground mb-4">Oct-Nov shows highest alert volume and false positive rate</p>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={seasonalPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="month" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Legend />
                  <Bar dataKey="alerts" name="Total Alerts" fill="hsl(45, 93%, 55%)" fillOpacity={0.7} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="falsePos" name="False Positives" fill="hsl(0, 72%, 55%)" fillOpacity={0.7} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Agent insights */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Agent 3 Key Learnings</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "Historical Pattern",
                  text: "Traffic ban in Oct 2025 reduced AQI by only 5% → Low impact. Stubble ban reduced by 25% → Prioritize agricultural policy in Oct-Nov",
                  color: "hsl(45, 93%, 55%)",
                },
                {
                  title: "Cost Optimization",
                  text: "Odd-even has highest ROI (7.5x) at ₹2 Cr cost. Deploy first before expensive factory shutdowns (₹8 Cr). Combined approach yields -135 AQI reduction.",
                  color: "hsl(170, 60%, 45%)",
                },
                {
                  title: "False Positive Reduction",
                  text: "Wind forecast confidence now included. Previously: AQI 310 forecast → Alert sent → Actual: 280 (unnecessary). Now: Wind speed check prevents 60% false alerts.",
                  color: "hsl(0, 72%, 55%)",
                },
              ].map((insight) => (
                <div key={insight.title} className="bg-secondary/30 rounded-lg p-4">
                  <h4 className="text-sm font-semibold mb-2" style={{ color: insight.color }}>{insight.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{insight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Health View */}
      {view === "health" && (
        <div className="space-y-6 animate-fade-up">
          {/* Health Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {healthImpact.map((h) => {
              const HIcon = h.icon;
              return (
                <div key={h.metric} className="glass-card p-5 text-center glow-sm">
                  <HIcon className="w-6 h-6 mx-auto mb-2" style={{ color: h.color }} />
                  <p className="text-2xl font-bold font-mono text-foreground">{h.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{h.metric}</p>
                  <span className={`text-xs font-mono mt-2 inline-block ${h.change.startsWith("+") ? "text-primary" : "text-accent"}`}>
                    {h.change} vs last year
                  </span>
                </div>
              );
            })}
          </div>

          {/* Citizen Features */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Citizen Dashboard Features</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { emoji: "📸", title: "Report Pollution", desc: "Upload photo + GPS location for government tracking" },
                { emoji: "🗺️", title: "Find Clean Zones", desc: "Nearest AQI < 100 areas for outdoor activities" },
                { emoji: "😷", title: "Health Advisory", desc: "N95 mask alerts, avoid jogging warnings based on AQI" },
                { emoji: "⏱️", title: "Govt Response Time", desc: "Track how fast authorities respond to pollution events" },
              ].map((f) => (
                <div key={f.title} className="bg-secondary/30 rounded-lg p-4 text-center hover:bg-secondary/50 transition-colors">
                  <span className="text-2xl">{f.emoji}</span>
                  <h4 className="text-sm font-semibold text-foreground mt-2">{f.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 48h Forecast Preview */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">48-Hour Forecast & Recommendations</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { day: "Today", aqi: 420, color: "hsl(330, 65%, 35%)", emoji: "🔴", rec: "Stay indoors, run air purifiers", reason: "Industrial + stubble peak" },
                { day: "Tomorrow", aqi: 350, color: "hsl(0, 72%, 55%)", emoji: "🔴", rec: "Limit outdoor time to 30 min", reason: "Factory shutdown taking effect" },
                { day: "Day 3", aqi: 280, color: "hsl(25, 95%, 53%)", emoji: "🟠", rec: "Moderate outdoor activity OK", reason: "Rain expected + continued enforcement" },
              ].map((f) => (
                <div key={f.day} className="bg-secondary/30 rounded-lg p-4 border-l-4" style={{ borderColor: f.color }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-foreground">{f.day}</span>
                    <span className="text-2xl font-bold font-mono" style={{ color: f.color }}>{f.aqi}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{f.emoji} {f.rec}</p>
                  <p className="text-[10px] text-muted-foreground italic">Why: {f.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ImpactAnalysis;

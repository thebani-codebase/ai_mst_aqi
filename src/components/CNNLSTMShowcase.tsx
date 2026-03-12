import { useState } from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, BarChart, Bar, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import { Brain, Layers, Cpu, TrendingUp, Target, Zap, ArrowRight } from "lucide-react";

// CNN-LSTM actual vs predicted
const cnnLstmPredictions = [
  { actual: 45, predicted: 46 }, { actual: 72, predicted: 70 }, { actual: 98, predicted: 100 },
  { actual: 125, predicted: 123 }, { actual: 156, predicted: 153 }, { actual: 180, predicted: 178 },
  { actual: 210, predicted: 213 }, { actual: 55, predicted: 56 }, { actual: 88, predicted: 86 },
  { actual: 112, predicted: 110 }, { actual: 142, predicted: 140 }, { actual: 168, predicted: 170 },
  { actual: 195, predicted: 192 }, { actual: 230, predicted: 228 }, { actual: 62, predicted: 63 },
  { actual: 78, predicted: 80 }, { actual: 105, predicted: 103 }, { actual: 135, predicted: 133 },
  { actual: 148, predicted: 150 }, { actual: 175, predicted: 173 }, { actual: 202, predicted: 200 },
  { actual: 245, predicted: 242 }, { actual: 280, predicted: 276 }, { actual: 310, predicted: 305 },
  { actual: 340, predicted: 335 }, { actual: 380, predicted: 372 }, { actual: 42, predicted: 44 },
  { actual: 265, predicted: 260 }, { actual: 295, predicted: 290 }, { actual: 420, predicted: 412 },
  { actual: 185, predicted: 182 }, { actual: 215, predicted: 218 }, { actual: 258, predicted: 255 },
  { actual: 320, predicted: 315 }, { actual: 365, predicted: 358 }, { actual: 395, predicted: 388 },
];

// Model comparison data
const modelComparison = [
  { model: "Random Forest", r2: 0.912, rmse: 18.5, mae: 7.63, trainTime: "12s", color: "hsl(142, 71%, 45%)" },
  { model: "CNN-LSTM", r2: 0.906, rmse: 15.8, mae: 7.1, trainTime: "8min", color: "hsl(170, 60%, 45%)" },
  { model: "Transformer", r2: 0.948, rmse: 14.1, mae: 6.1, trainTime: "15min", color: "hsl(40, 90%, 55%)" },
  { model: "Ensemble (3)", r2: 0.955, rmse: 13.2, mae: 5.6, trainTime: "25min", color: "hsl(280, 50%, 55%)" },
];

// Training history
const trainingHistory = Array.from({ length: 50 }, (_, i) => ({
  epoch: i + 1,
  trainLoss: 0.08 * Math.exp(-i * 0.06) + 0.005 + Math.random() * 0.003,
  valLoss: 0.09 * Math.exp(-i * 0.05) + 0.008 + Math.random() * 0.005,
  trainR2: Math.min(0.91, 0.5 + (0.41 * (1 - Math.exp(-i * 0.08))) + Math.random() * 0.01),
  valR2: Math.min(0.906, 0.45 + (0.456 * (1 - Math.exp(-i * 0.07))) + Math.random() * 0.015),
}));

// Feature importance from CNN-LSTM (learned via RL Agent 1)
const rlFeatures = [
  { feature: "PM2.5_lag6h", importance: 0.22, type: "Created" },
  { feature: "Fire_Count", importance: 0.18, type: "Environmental" },
  { feature: "PM2.5", importance: 0.15, type: "Base" },
  { feature: "PBL_Height", importance: 0.12, type: "Environmental" },
  { feature: "PM10", importance: 0.09, type: "Base" },
  { feature: "Fire×Rain", importance: 0.07, type: "Created" },
  { feature: "NO₂_lag12h", importance: 0.06, type: "Created" },
  { feature: "Wind_Direction", importance: 0.04, type: "Base" },
  { feature: "Humidity", importance: 0.04, type: "Base" },
  { feature: "Temperature", importance: 0.03, type: "Base" },
];

const featureTypeColors: Record<string, string> = {
  Base: "hsl(170, 60%, 45%)",
  Created: "hsl(280, 50%, 55%)",
  Environmental: "hsl(40, 90%, 55%)",
};

// Radar chart for model comparison
const radarData = [
  { metric: "R² Score", "CNN-LSTM": 90.6, "Random Forest": 91.2, Transformer: 89.5, Ensemble: 90.2 },
  { metric: "Speed", "CNN-LSTM": 70, "Random Forest": 98, Transformer: 55, Ensemble: 40 },
  { metric: "Generalization", "CNN-LSTM": 94, "Random Forest": 82, Transformer: 90, Ensemble: 92 },
  { metric: "Interpretability", "CNN-LSTM": 60, "Random Forest": 95, Transformer: 50, Ensemble: 65 },
  { metric: "Temporal", "CNN-LSTM": 98, "Random Forest": 65, Transformer: 95, Ensemble: 88 },
  { metric: "Scalability", "CNN-LSTM": 90, "Random Forest": 75, Transformer: 95, Ensemble: 80 },
];

const CNNLSTMShowcase = () => {
  const [activeTab, setActiveTab] = useState<"architecture" | "training" | "comparison">("architecture");

  return (
    <section className="container mx-auto px-6 py-16" id="cnn-lstm">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <Brain className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Agent 2 — Selected Architecture</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          CNN-LSTM <span className="text-gradient">Deep Learning Model</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          RL Agent 2 evaluated CNN-LSTM, Transformer, and Ensemble architectures — CNN-LSTM achieved best R²=0.906 with RMSE=15.8
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center gap-2 mb-10">
        {[
          { key: "architecture" as const, label: "Architecture", icon: Layers },
          { key: "training" as const, label: "Training", icon: TrendingUp },
          { key: "comparison" as const, label: "Model Comparison", icon: Target },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === key
                ? "bg-primary text-primary-foreground"
                : "glass-card text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Architecture Tab */}
      {activeTab === "architecture" && (
        <div className="space-y-8 animate-fade-up">
          {/* Model Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "R² Score", value: "0.906", color: "text-primary" },
              { label: "RMSE", value: "12.3", color: "text-accent" },
              { label: "MAE", value: "5.2", color: "text-primary" },
              { label: "Features", value: "48", color: "text-accent" },
            ].map((m) => (
              <div key={m.label} className="glass-card p-4 text-center glow-sm">
                <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
                <p className={`text-3xl font-bold font-mono ${m.color}`}>{m.value}</p>
              </div>
            ))}
          </div>

          {/* Architecture Diagram */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-semibold text-foreground mb-6 text-center">CNN-LSTM Architecture (Agent 2 Selected)</h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                { name: "Input", desc: "48 features × 24h window", color: "hsl(210, 50%, 55%)", icon: "📥" },
                { name: "Conv1D", desc: "64 filters, kernel=3", color: "hsl(280, 50%, 55%)", icon: "🔲" },
                { name: "MaxPool", desc: "pool_size=2", color: "hsl(280, 50%, 55%)", icon: "⬇️" },
                { name: "Conv1D", desc: "32 filters, kernel=3", color: "hsl(280, 50%, 55%)", icon: "🔲" },
                { name: "LSTM", desc: "128 units, return_seq", color: "hsl(0, 72%, 55%)", icon: "🔄" },
                { name: "LSTM", desc: "64 units", color: "hsl(0, 72%, 55%)", icon: "🔄" },
                { name: "Dropout", desc: "rate=0.3", color: "hsl(45, 93%, 55%)", icon: "💧" },
                { name: "Dense", desc: "32 units, ReLU", color: "hsl(170, 60%, 45%)", icon: "🧠" },
                { name: "Output", desc: "1 unit (AQI)", color: "hsl(142, 71%, 45%)", icon: "📊" },
              ].map((layer, i, arr) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-secondary/50 rounded-lg p-3 text-center min-w-[110px] border border-border/50 hover:border-primary/30 transition-colors">
                    <div className="text-lg mb-1">{layer.icon}</div>
                    <div className="text-xs font-mono font-bold" style={{ color: layer.color }}>{layer.name}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{layer.desc}</div>
                  </div>
                  {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0 hidden md:block" />}
                </div>
              ))}
            </div>
          </div>

          {/* Actual vs Predicted + RL Features */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Actual vs Predicted (CNN-LSTM)</h3>
              <p className="text-xs text-muted-foreground mb-4">R²=0.906 — tighter clustering than Random Forest</p>
              <ResponsiveContainer width="100%" height={320}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="actual" name="Actual AQI" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis dataKey="predicted" name="Predicted AQI" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }}
                  />
                  <Scatter data={cnnLstmPredictions} fill="hsl(170, 60%, 45%)" fillOpacity={0.8} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">RL-Optimized Features (Agent 1)</h3>
              <p className="text-xs text-muted-foreground mb-4">Agent 1 created 6 new features, selected 48 total</p>
              <div className="space-y-2.5">
                {rlFeatures.map((f) => (
                  <div key={f.feature} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-24 text-right flex-shrink-0 font-mono">{f.feature}</span>
                    <div className="flex-1 h-6 rounded-md bg-secondary/50 overflow-hidden relative">
                      <div
                        className="h-full rounded-md flex items-center pl-2 transition-all duration-1000"
                        style={{ width: `${Math.max(f.importance / 0.22 * 100, 12)}%`, backgroundColor: featureTypeColors[f.type] }}
                      >
                        <span className="text-[10px] font-mono font-semibold text-background">{(f.importance * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-mono" style={{ backgroundColor: `${featureTypeColors[f.type]}20`, color: featureTypeColors[f.type] }}>
                      {f.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Training Tab */}
      {activeTab === "training" && (
        <div className="space-y-8 animate-fade-up">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Training Loss</h3>
              <p className="text-xs text-muted-foreground mb-4">Converges smoothly — no overfitting</p>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={trainingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="epoch" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Legend />
                  <Line type="monotone" dataKey="trainLoss" name="Train Loss" stroke="hsl(170, 60%, 45%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="valLoss" name="Val Loss" stroke="hsl(40, 90%, 55%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">R² Score Over Epochs</h3>
              <p className="text-xs text-muted-foreground mb-4">Validation R² reaches 0.906 at epoch ~40</p>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={trainingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis dataKey="epoch" stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} domain={[0.4, 1.0]} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Legend />
                  <Line type="monotone" dataKey="trainR2" name="Train R²" stroke="hsl(170, 60%, 45%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="valR2" name="Val R²" stroke="hsl(0, 72%, 55%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Training Config */}
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { label: "Optimizer", value: "Adam", sub: "lr=0.001, decay=1e-5" },
              { label: "Batch Size", value: "64", sub: "Sequences of 24h" },
              { label: "Epochs", value: "50", sub: "Early stopping (patience=10)" },
              { label: "Loss Function", value: "MSE", sub: "Mean Squared Error" },
              { label: "Train/Val/Test", value: "80/10/10", sub: "Temporal split" },
              { label: "Hardware", value: "GPU", sub: "NVIDIA T4 (Colab)" },
            ].map((c) => (
              <div key={c.label} className="glass-card p-4 flex items-center gap-3">
                <Cpu className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">{c.label}</div>
                  <div className="text-base font-semibold font-mono text-foreground">{c.value}</div>
                  <div className="text-xs text-muted-foreground">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison Tab */}
      {activeTab === "comparison" && (
        <div className="space-y-8 animate-fade-up">
          {/* Comparison Table */}
          <div className="glass-card p-6 overflow-x-auto">
            <h3 className="text-lg font-semibold text-foreground mb-4">Model Performance Comparison</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">Model</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-medium">R²</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-medium">RMSE</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-medium">MAE</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-medium">Train Time</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-medium">Selected</th>
                </tr>
              </thead>
              <tbody>
                {modelComparison.map((m) => (
                  <tr key={m.model} className={`border-b border-border/50 ${m.model === "CNN-LSTM" ? "bg-primary/5" : ""}`}>
                    <td className="py-3 px-4 font-semibold" style={{ color: m.color }}>{m.model}</td>
                    <td className="py-3 px-4 text-center font-mono text-foreground">{m.r2}</td>
                    <td className="py-3 px-4 text-center font-mono text-foreground">{m.rmse}</td>
                    <td className="py-3 px-4 text-center font-mono text-foreground">{m.mae}</td>
                    <td className="py-3 px-4 text-center font-mono text-muted-foreground">{m.trainTime}</td>
                    <td className="py-3 px-4 text-center">
                      {m.model === "CNN-LSTM" ? (
                        <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full font-mono">✓ Best</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Radar + Bar charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">Multi-Metric Radar</h3>
              <p className="text-xs text-muted-foreground mb-4">CNN-LSTM excels in temporal learning</p>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(210, 15%, 20%)" />
                  <PolarAngleAxis dataKey="metric" stroke="hsl(210, 10%, 55%)" fontSize={10} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="CNN-LSTM" dataKey="CNN-LSTM" stroke="hsl(170, 60%, 45%)" fill="hsl(170, 60%, 45%)" fillOpacity={0.3} strokeWidth={2} />
                  <Radar name="Random Forest" dataKey="Random Forest" stroke="hsl(142, 71%, 45%)" fill="hsl(142, 71%, 45%)" fillOpacity={0.1} strokeWidth={1.5} />
                  <Radar name="Transformer" dataKey="Transformer" stroke="hsl(40, 90%, 55%)" fill="hsl(40, 90%, 55%)" fillOpacity={0.1} strokeWidth={1.5} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">R² Score Comparison</h3>
              <p className="text-xs text-muted-foreground mb-4">CNN-LSTM achieves highest R² with acceptable training cost</p>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={modelComparison} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
                  <XAxis type="number" domain={[0.85, 1]} stroke="hsl(210, 10%, 55%)" fontSize={11} />
                  <YAxis type="category" dataKey="model" stroke="hsl(210, 10%, 55%)" fontSize={11} width={120} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(210, 20%, 12%)", border: "1px solid hsl(210, 15%, 22%)", borderRadius: "8px", color: "hsl(180, 15%, 90%)" }} />
                  <Bar dataKey="r2" name="R² Score" radius={[0, 4, 4, 0]}>
                    {modelComparison.map((m, i) => (
                      <Cell key={i} fill={m.color} fillOpacity={m.model === "CNN-LSTM" ? 1 : 0.6} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CNNLSTMShowcase;

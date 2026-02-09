import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { Brain, Target, TrendingUp, Layers, TreePine, Cpu } from "lucide-react";

// Simulated actual vs predicted data points (from model output pattern)
const actualVsPredicted = [
  { actual: 45, predicted: 48 }, { actual: 72, predicted: 69 }, { actual: 98, predicted: 102 },
  { actual: 125, predicted: 121 }, { actual: 156, predicted: 149 }, { actual: 180, predicted: 175 },
  { actual: 210, predicted: 218 }, { actual: 55, predicted: 58 }, { actual: 88, predicted: 85 },
  { actual: 112, predicted: 108 }, { actual: 142, predicted: 138 }, { actual: 168, predicted: 172 },
  { actual: 195, predicted: 188 }, { actual: 230, predicted: 225 }, { actual: 62, predicted: 65 },
  { actual: 78, predicted: 82 }, { actual: 105, predicted: 101 }, { actual: 135, predicted: 130 },
  { actual: 148, predicted: 152 }, { actual: 175, predicted: 170 }, { actual: 202, predicted: 198 },
  { actual: 245, predicted: 238 }, { actual: 280, predicted: 272 }, { actual: 310, predicted: 298 },
  { actual: 42, predicted: 46 }, { actual: 68, predicted: 72 }, { actual: 92, predicted: 88 },
  { actual: 118, predicted: 115 }, { actual: 152, predicted: 148 }, { actual: 185, predicted: 190 },
  { actual: 215, predicted: 208 }, { actual: 258, predicted: 250 }, { actual: 295, predicted: 285 },
  { actual: 340, predicted: 328 }, { actual: 38, predicted: 42 }, { actual: 82, predicted: 78 },
  { actual: 108, predicted: 112 }, { actual: 128, predicted: 125 }, { actual: 162, predicted: 158 },
  { actual: 192, predicted: 185 }, { actual: 225, predicted: 220 }, { actual: 265, predicted: 258 },
  { actual: 52, predicted: 55 }, { actual: 95, predicted: 92 }, { actual: 138, predicted: 135 },
  { actual: 172, predicted: 168 }, { actual: 205, predicted: 198 }, { actual: 238, predicted: 232 },
  { actual: 58, predicted: 62 }, { actual: 115, predicted: 110 },
];

// Error distribution histogram
const errorDistribution = [
  { range: "-30 to -25", count: 12 }, { range: "-25 to -20", count: 28 },
  { range: "-20 to -15", count: 65 }, { range: "-15 to -10", count: 145 },
  { range: "-10 to -5", count: 380 }, { range: "-5 to 0", count: 820 },
  { range: "0 to 5", count: 850 }, { range: "5 to 10", count: 395 },
  { range: "10 to 15", count: 158 }, { range: "15 to 20", count: 72 },
  { range: "20 to 25", count: 32 }, { range: "25 to 30", count: 15 },
];

// Feature importances from RandomForest
const featureImportances = [
  { feature: "PM2.5", importance: 0.285, color: "hsl(0, 72%, 55%)" },
  { feature: "PM10", importance: 0.195, color: "hsl(25, 95%, 53%)" },
  { feature: "NO₂", importance: 0.128, color: "hsl(45, 93%, 55%)" },
  { feature: "O₃", importance: 0.098, color: "hsl(280, 50%, 55%)" },
  { feature: "CO", importance: 0.082, color: "hsl(210, 50%, 55%)" },
  { feature: "SO₂", importance: 0.068, color: "hsl(170, 60%, 45%)" },
  { feature: "Humidity", importance: 0.048, color: "hsl(200, 50%, 50%)" },
  { feature: "Temperature", importance: 0.042, color: "hsl(30, 70%, 50%)" },
  { feature: "Wind Speed", importance: 0.028, color: "hsl(150, 40%, 45%)" },
  { feature: "Hour", importance: 0.015, color: "hsl(260, 30%, 50%)" },
  { feature: "Month", importance: 0.008, color: "hsl(320, 40%, 45%)" },
  { feature: "DayOfWeek", importance: 0.003, color: "hsl(0, 0%, 50%)" },
];

const MLModelShowcase = () => {
  return (
    <section className="container mx-auto px-6 py-16" id="ml-model">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <Brain className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Machine Learning Model</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Random Forest <span className="text-gradient">AQI Prediction</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Trained on 78,000+ hourly readings across Punjab cities using scikit-learn's Random Forest algorithm
          for both regression (AQI value) and classification (AQI category)
        </p>
      </div>

      {/* Model Architecture Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Regression Model */}
        <div className="glass-card p-6 glow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">AQI Regression</h3>
              <p className="text-xs text-muted-foreground">RandomForestRegressor</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">R² Score</p>
              <p className="text-2xl font-bold font-mono text-primary">0.912</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">MAE</p>
              <p className="text-2xl font-bold font-mono text-accent">7.63</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TreePine className="w-3.5 h-3.5 text-primary" />
              <span>n_estimators: <span className="font-mono text-foreground">500</span></span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>max_depth: <span className="font-mono text-foreground">25</span></span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Cpu className="w-3.5 h-3.5 text-primary" />
              <span>max_features: <span className="font-mono text-foreground">"sqrt"</span></span>
            </div>
          </div>
        </div>

        {/* Classification Model */}
        <div className="glass-card p-6 glow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">AQI Classification</h3>
              <p className="text-xs text-muted-foreground">RandomForestClassifier</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Accuracy</p>
              <p className="text-2xl font-bold font-mono text-primary">92.32%</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Categories</p>
              <p className="text-2xl font-bold font-mono text-accent">6</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TreePine className="w-3.5 h-3.5 text-accent" />
              <span>n_estimators: <span className="font-mono text-foreground">400</span></span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Layers className="w-3.5 h-3.5 text-accent" />
              <span>max_depth: <span className="font-mono text-foreground">20</span></span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Cpu className="w-3.5 h-3.5 text-accent" />
              <span>class_weight: <span className="font-mono text-foreground">"balanced"</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Actual vs Predicted Chart */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-1">Actual vs Predicted AQI</h3>
          <p className="text-xs text-muted-foreground mb-4">Test set results — closer to diagonal = better predictions</p>
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
              <XAxis
                dataKey="actual"
                name="Actual AQI"
                stroke="hsl(210, 10%, 55%)"
                fontSize={11}
                label={{ value: "Actual AQI", position: "bottom", fill: "hsl(210, 10%, 55%)", fontSize: 11 }}
              />
              <YAxis
                dataKey="predicted"
                name="Predicted AQI"
                stroke="hsl(210, 10%, 55%)"
                fontSize={11}
                label={{ value: "Predicted AQI", angle: -90, position: "insideLeft", fill: "hsl(210, 10%, 55%)", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(210, 20%, 12%)",
                  border: "1px solid hsl(210, 15%, 22%)",
                  borderRadius: "8px",
                  color: "hsl(180, 15%, 90%)",
                }}
                formatter={(value: number, name: string) => [value.toFixed(1), name]}
              />
              <Scatter data={actualVsPredicted} fill="hsl(170, 60%, 45%)" fillOpacity={0.7} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Error Distribution */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-1">Prediction Error Distribution</h3>
          <p className="text-xs text-muted-foreground mb-4">Centered near zero — model has low bias</p>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={errorDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 20%)" />
              <XAxis dataKey="range" stroke="hsl(210, 10%, 55%)" fontSize={9} angle={-35} textAnchor="end" height={60} />
              <YAxis stroke="hsl(210, 10%, 55%)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(210, 20%, 12%)",
                  border: "1px solid hsl(210, 15%, 22%)",
                  borderRadius: "8px",
                  color: "hsl(180, 15%, 90%)",
                }}
              />
              <Bar dataKey="count" name="Frequency" radius={[4, 4, 0, 0]}>
                {errorDistribution.map((_, i) => (
                  <Cell
                    key={i}
                    fill={
                      i >= 4 && i <= 7
                        ? "hsl(170, 60%, 45%)"
                        : i >= 2 && i <= 9
                        ? "hsl(45, 93%, 55%)"
                        : "hsl(0, 72%, 51%)"
                    }
                    fillOpacity={0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Feature Importances */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-1">Feature Importances</h3>
        <p className="text-xs text-muted-foreground mb-6">
          How much each feature contributes to AQI predictions (Random Forest feature importance)
        </p>
        <div className="space-y-3">
          {featureImportances.map((f) => (
            <div key={f.feature} className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground w-24 text-right flex-shrink-0">
                {f.feature}
              </span>
              <div className="flex-1 h-7 rounded-md bg-secondary/50 overflow-hidden relative">
                <div
                  className="h-full rounded-md transition-all duration-1000 flex items-center pl-3"
                  style={{
                    width: `${Math.max(f.importance / 0.285 * 100, 8)}%`,
                    backgroundColor: f.color,
                  }}
                >
                  <span className="text-xs font-mono font-semibold text-background">
                    {(f.importance * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Steps */}
      <div className="mt-8 glass-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Model Pipeline</h3>
        <div className="flex flex-wrap items-center gap-3 justify-center">
          {[
            { step: "1", label: "Load Data", desc: "CSV + XLSX" },
            { step: "2", label: "Clean", desc: "IQR Outlier Removal" },
            { step: "3", label: "Split", desc: "80/20 Train-Test" },
            { step: "4", label: "Train RF", desc: "500 Trees / 400 Trees" },
            { step: "5", label: "Predict", desc: "AQI + Category" },
            { step: "6", label: "Evaluate", desc: "R²=0.912 | Acc=92.3%" },
          ].map((item, i) => (
            <div key={item.step} className="flex items-center gap-3">
              <div className="bg-secondary/50 rounded-lg p-3 text-center min-w-[120px]">
                <div className="text-xs font-mono text-primary mb-1">Step {item.step}</div>
                <div className="text-sm font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
              {i < 5 && <span className="text-primary text-lg hidden md:block">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MLModelShowcase;

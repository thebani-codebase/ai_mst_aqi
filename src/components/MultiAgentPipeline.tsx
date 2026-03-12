import { useState } from "react";
import { Brain, Cpu, Network, Zap, ArrowRight, ChevronDown, ChevronUp, MessageSquare, Workflow, Database, Cog } from "lucide-react";

const phases = [
  {
    id: 1,
    icon: Database,
    title: "Data Ingestion & Preprocessing",
    color: "hsl(170, 60%, 45%)",
    description: "Multi-source data fusion from Punjab monitoring stations",
    details: [
      { label: "Base Dataset", items: ["Punjab AQI (78K+ hourly records)", "6 Pollutants (PM2.5, PM10, NO₂, SO₂, CO, O₃)", "Meteorology (Temp, Humidity, Wind)"] },
      { label: "Environmental Features", items: ["Fire counts (NASA FIRMS satellite)", "Rainfall data (IMD)", "Planetary Boundary Layer (ERA5)"] },
      { label: "Data Harmonization", items: ["Hourly record merging", "IQR outlier removal", "Temporal alignment", "City-wise segregation (Patiala, Ludhiana, Bathinda)"] },
    ],
  },
  {
    id: 2,
    icon: Network,
    title: "Multi-Agent System Initialization",
    color: "hsl(40, 90%, 55%)",
    description: "3 specialized RL agents with shared memory and communication",
    details: [
      { label: "Agent 1 — Feature Engineer", items: ["RL-driven feature selection & creation", "Lag features (6h, 12h, 24h)", "Interaction features (Fire×Rain)", "Removes low-importance features"] },
      { label: "Agent 2 — Model Selector", items: ["Architecture search (CNN-LSTM, Transformer, Ensemble)", "Hyperparameter optimization via PPO", "Auto-selects best model per city"] },
      { label: "Agent 3 — Intervention Planner", items: ["Policy recommendation engine", "Cost-benefit optimization", "Alert generation (Red/Yellow/Green)"] },
    ],
  },
  {
    id: 3,
    icon: Cog,
    title: "Agent 1 — Feature Engineering (RL-Driven)",
    color: "hsl(280, 50%, 55%)",
    description: "Policy gradient optimization for feature space exploration",
    details: [
      { label: "State Observation", items: ["Current feature set (42 initial features)", "Model performance metrics", "Feature correlations matrix", "Computational budget tracking"] },
      { label: "Policy Network Actions", items: ["SELECT: Keep existing features", "CREATE: New combinations (e.g., PM2.5_lag6)", "REMOVE: Prune redundant features", "TRANSFORM: Apply log/sqrt scaling"] },
      { label: "Output", items: ["Optimized feature set: 42 → 48 features", "Top features: Fire_Count, PM2.5_lag6, PBL_Height", "Feature importance scores for Agent 2"] },
    ],
  },
  {
    id: 4,
    icon: Brain,
    title: "Agent 2 — CNN-LSTM Model Architecture",
    color: "hsl(0, 72%, 55%)",
    description: "Deep learning model selected and tuned by RL agent",
    details: [
      { label: "CNN-LSTM (Selected)", items: ["Conv1D(64 filters, kernel=3) → MaxPool", "LSTM(128 units) → LSTM(64 units)", "Dense(1) output for AQI prediction", "R² = 0.906, RMSE = 15.8"] },
      { label: "Alternatives Evaluated", items: ["Transformer (4-head attention + positional encoding)", "Ensemble (3-model weighted average)", "CNN-LSTM chosen for best accuracy-speed tradeoff"] },
      { label: "Training Setup", items: ["80% train / 10% validation / 10% test", "PPO-optimized learning rate & architecture", "City-specific fine-tuning"] },
    ],
  },
  {
    id: 5,
    icon: Zap,
    title: "Agent 3 — Intervention Planning",
    color: "hsl(25, 95%, 53%)",
    description: "Automated policy recommendations based on AQI forecasts",
    details: [
      { label: "Severe (AQI > 400)", items: ["🔴 RED ALERT — Schools closed, traffic ban", "Factory shutdown orders", "Anti-smog gun deployment", "Hospital preparedness activation"] },
      { label: "Poor (200–300 AQI)", items: ["🟠 YELLOW ALERT — Outdoor advisories", "Odd-even traffic scheme", "Construction ban enforcement", "Enhanced air monitoring"] },
      { label: "Good (AQI < 100)", items: ["🟢 NO ACTION — Continue monitoring", "Routine sensor calibration", "Long-term green infrastructure planning"] },
    ],
  },
  {
    id: 6,
    icon: MessageSquare,
    title: "Inter-Agent Communication",
    color: "hsl(210, 50%, 55%)",
    description: "Collaborative feedback loop between all 3 agents",
    details: [
      { label: "A1 → A2 Messages", items: ["\"Feature set optimized: 48 features\"", "\"Top 10: Fire_Count, PM2.5_lag6, PBL_Height\"", "\"Seasonal interaction features added\""] },
      { label: "A2 → A3 Messages", items: ["\"Model trained — R²=0.906, RMSE=15.8\"", "\"Forecast: Ludhiana AQI=380 ±20 (next 24h)\"", "\"Confidence: 94% for severe category\""] },
      { label: "A3 → A1 Feedback", items: ["\"Need better fire prediction accuracy\"", "\"Oct-Nov errors too high — add stubble features\"", "\"Wind direction causing false positives\""] },
    ],
  },
  {
    id: 7,
    icon: Workflow,
    title: "PPO Policy Update & Reward",
    color: "hsl(142, 71%, 45%)",
    description: "Global reward optimization across all agents",
    details: [
      { label: "Reward Function", items: ["R = α·R_accuracy + β·R_efficiency + γ·R_intervention", "R_accuracy = f(R²) — prediction quality", "R_efficiency = -computation_time", "R_intervention = lives_saved / cost_avoided"] },
      { label: "Agent Rewards (Episode)", items: ["Agent 1: +20 (R² improved, novel features)", "Agent 2: +25 (RMSE down, stable model)", "Agent 3: +40 (timely alerts, lives saved)"] },
      { label: "PPO Update", items: ["Collect trajectory (s,a,r,s') tuples", "Compute advantage A(s,a) = Q - V", "Clipped policy update θ ← θ + ∇L_CLIP", "1000 iterations until convergence"] },
    ],
  },
];

const MultiAgentPipeline = () => {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(2);

  return (
    <section className="container mx-auto px-6 py-16" id="pipeline">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <Workflow className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">System Architecture</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Multi-Agent <span className="text-gradient">RL Pipeline</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          3 specialized agents collaborating via PPO reinforcement learning — from raw data to actionable intervention policies
        </p>
      </div>

      {/* Agent Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {[
          { name: "Feature Engineer", icon: Cpu, color: "hsl(280, 50%, 55%)", reward: "+20", action: "42 → 48 features", desc: "RL-driven feature selection, creation & pruning" },
          { name: "Model Selector", icon: Brain, color: "hsl(0, 72%, 55%)", reward: "+25", action: "R²=0.906", desc: "CNN-LSTM architecture search & hyperparameter tuning" },
          { name: "Intervention Planner", icon: Zap, color: "hsl(25, 95%, 53%)", reward: "+40", action: "3 alert levels", desc: "Cost-benefit optimized policy recommendations" },
        ].map((agent, i) => (
          <div key={i} className="glass-card p-6 glow-sm group hover:border-primary/30 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${agent.color}20` }}>
                <agent.icon className="w-6 h-6" style={{ color: agent.color }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Agent {i + 1}</h3>
                <p className="text-xs font-mono" style={{ color: agent.color }}>{agent.name}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{agent.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono bg-secondary/50 px-3 py-1 rounded-full text-foreground">{agent.action}</span>
              <span className="text-sm font-bold font-mono text-primary">Reward: {agent.reward}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline Steps */}
      <div className="space-y-3">
        {phases.map((phase, idx) => {
          const isExpanded = expandedPhase === phase.id;
          const Icon = phase.icon;
          return (
            <div key={phase.id} className="glass-card overflow-hidden transition-all duration-300">
              <button
                onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-secondary/20 transition-colors"
              >
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-mono font-bold text-muted-foreground w-8">P{phase.id}</span>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${phase.color}20` }}>
                    <Icon className="w-5 h-5" style={{ color: phase.color }} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-foreground">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{phase.description}</p>
                </div>
                {idx < phases.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-muted-foreground hidden lg:block flex-shrink-0" />
                )}
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 animate-fade-up">
                  <div className="grid md:grid-cols-3 gap-4 pt-2 border-t border-border/50">
                    {phase.details.map((detail, di) => (
                      <div key={di} className="bg-secondary/30 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-foreground mb-3" style={{ color: phase.color }}>
                          {detail.label}
                        </h4>
                        <ul className="space-y-1.5">
                          {detail.items.map((item, ii) => (
                            <li key={ii} className="text-xs text-muted-foreground flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: phase.color }} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MultiAgentPipeline;

import { Wind, Activity, MapPin, Brain, Cpu, Zap, Network } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-14">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/30 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-up">
          <Network className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Multi-Agent RL System • Punjab AQI • 2021–2023</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-gradient">Air Quality</span>
          <br />
          <span className="text-foreground">Intelligence Platform</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Multi-agent reinforcement learning system for AQI forecasting and intervention planning across Punjab — 
          CNN-LSTM model with R²=0.906 powered by 78,000+ hourly readings.
        </p>

        <div className="flex flex-wrap justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          {[
            { icon: Brain, label: "3 RL Agents", sub: "Feature • Model • Intervention" },
            { icon: Cpu, label: "CNN-LSTM", sub: "R²=0.906, RMSE=15.8" },
            { icon: MapPin, label: "6 Cities", sub: "Live AQI Map + Forecasts" },
            { icon: Zap, label: "Smart Alerts", sub: "Auto policy recommendations" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="glass-card px-6 py-4 flex items-center gap-3 glow-sm hover:border-primary/30 transition-all">
              <Icon className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick stats bar */}
        <div className="mt-10 inline-flex flex-wrap justify-center gap-6 px-6 py-3 rounded-full glass-card animate-fade-up" style={{ animationDelay: "0.4s" }}>
          {[
            { value: "78K+", label: "Records" },
            { value: "48", label: "Features" },
            { value: "90.6%", label: "R² Score" },
            { value: "3", label: "Alert Levels" },
          ].map((s) => (
            <div key={s.label} className="text-center px-2">
              <p className="text-lg font-bold font-mono text-primary">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

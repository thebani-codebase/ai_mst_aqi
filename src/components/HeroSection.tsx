import { Wind, Activity, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/30 animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-up">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Punjab AQI Monitoring • 2021–2023</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-gradient">Air Quality</span>
          <br />
          <span className="text-foreground">Prediction Dashboard</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Real-time analysis and prediction of Air Quality Index across Punjab's major cities — 
          powered by 78,000+ hourly readings.
        </p>

        <div className="flex flex-wrap justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          {[
            { icon: MapPin, label: "3 Cities", sub: "Patiala • Ludhiana • Bathinda" },
            { icon: Wind, label: "9 Parameters", sub: "PM2.5, PM10, NO₂, SO₂ & more" },
            { icon: Activity, label: "78K+ Records", sub: "Hourly data 2021–2023" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="glass-card px-6 py-4 flex items-center gap-3 glow-sm">
              <Icon className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

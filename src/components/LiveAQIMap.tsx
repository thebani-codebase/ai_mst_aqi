import { useState, useEffect } from "react";
import { MapPin, Wind, Flame, Factory, TreePine, AlertTriangle, Droplets } from "lucide-react";

interface CityData {
  name: string;
  aqi: number;
  lat: number;
  lng: number;
  x: number;  // percentage position on SVG map
  y: number;
  sources: { label: string; pct: number; icon: string }[];
  windDir: string;
  windSpeed: number;
  fireCount: number;
  forecast24h: number;
  forecast48h: number;
  zone: "industrial" | "residential" | "agricultural";
  alerts: string[];
}

const cityData: CityData[] = [
  {
    name: "Amritsar", aqi: 180, lat: 31.63, lng: 74.87, x: 28, y: 15,
    sources: [{ label: "Vehicular", pct: 35, icon: "🚗" }, { label: "Industrial", pct: 25, icon: "🏭" }, { label: "Stubble", pct: 25, icon: "🔥" }, { label: "Others", pct: 15, icon: "🌫️" }],
    windDir: "NW", windSpeed: 8, fireCount: 28, forecast24h: 175, forecast48h: 160,
    zone: "residential", alerts: ["Monitor air quality"],
  },
  {
    name: "Jalandhar", aqi: 265, lat: 31.32, lng: 75.57, x: 48, y: 20,
    sources: [{ label: "Industrial", pct: 30, icon: "🏭" }, { label: "Vehicular", pct: 30, icon: "🚗" }, { label: "Stubble", pct: 25, icon: "🔥" }, { label: "Construction", pct: 15, icon: "🏗️" }],
    windDir: "NW", windSpeed: 10, fireCount: 45, forecast24h: 250, forecast48h: 220,
    zone: "industrial", alerts: ["Odd-even advisory", "Construction ban"],
  },
  {
    name: "Ludhiana", aqi: 420, lat: 30.9, lng: 75.86, x: 52, y: 42,
    sources: [{ label: "Industrial", pct: 40, icon: "🏭" }, { label: "Vehicular", pct: 25, icon: "🚗" }, { label: "Stubble", pct: 20, icon: "🔥" }, { label: "Construction", pct: 15, icon: "🏗️" }],
    windDir: "NW", windSpeed: 12, fireCount: 87, forecast24h: 380, forecast48h: 310,
    zone: "industrial", alerts: ["RED ALERT", "Factory shutdown", "School closure", "Traffic ban"],
  },
  {
    name: "Patiala", aqi: 280, lat: 30.34, lng: 76.38, x: 65, y: 55,
    sources: [{ label: "Vehicular", pct: 30, icon: "🚗" }, { label: "Stubble", pct: 25, icon: "🔥" }, { label: "Industrial", pct: 20, icon: "🏭" }, { label: "Construction", pct: 15, icon: "🏗️" }, { label: "Others", pct: 10, icon: "🌫️" }],
    windDir: "NW", windSpeed: 9, fireCount: 52, forecast24h: 260, forecast48h: 230,
    zone: "residential", alerts: ["YELLOW ALERT", "Outdoor advisory", "N95 recommended"],
  },
  {
    name: "Bathinda", aqi: 350, lat: 30.21, lng: 74.95, x: 25, y: 62,
    sources: [{ label: "Stubble", pct: 40, icon: "🔥" }, { label: "Industrial", pct: 25, icon: "🏭" }, { label: "Dust", pct: 20, icon: "🌫️" }, { label: "Vehicular", pct: 15, icon: "🚗" }],
    windDir: "W", windSpeed: 14, fireCount: 143, forecast24h: 320, forecast48h: 280,
    zone: "agricultural", alerts: ["RED ALERT", "Stubble enforcement", "Anti-smog guns deployed"],
  },
  {
    name: "Sangrur", aqi: 295, lat: 30.26, lng: 75.84, x: 48, y: 68,
    sources: [{ label: "Stubble", pct: 35, icon: "🔥" }, { label: "Industrial", pct: 25, icon: "🏭" }, { label: "Vehicular", pct: 20, icon: "🚗" }, { label: "Others", pct: 20, icon: "🌫️" }],
    windDir: "NW", windSpeed: 11, fireCount: 98, forecast24h: 275, forecast48h: 240,
    zone: "agricultural", alerts: ["YELLOW ALERT", "Stubble monitoring active"],
  },
];

const getAQILevel = (aqi: number) => {
  if (aqi <= 50) return { label: "Good", color: "hsl(142, 71%, 45%)", emoji: "🟢", bg: "bg-green-500/20" };
  if (aqi <= 100) return { label: "Satisfactory", color: "hsl(82, 65%, 50%)", emoji: "🟢", bg: "bg-lime-500/20" };
  if (aqi <= 200) return { label: "Moderate", color: "hsl(45, 93%, 55%)", emoji: "🟡", bg: "bg-yellow-500/20" };
  if (aqi <= 300) return { label: "Poor", color: "hsl(25, 95%, 53%)", emoji: "🟠", bg: "bg-orange-500/20" };
  if (aqi <= 400) return { label: "Very Poor", color: "hsl(0, 72%, 51%)", emoji: "🔴", bg: "bg-red-500/20" };
  return { label: "Severe", color: "hsl(330, 65%, 35%)", emoji: "🔴", bg: "bg-red-900/30" };
};

const LiveAQIMap = () => {
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setPulse((p) => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="container mx-auto px-6 py-16" id="live-map">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Real-Time Monitoring</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Live Punjab <span className="text-gradient">AQI Map</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Interactive air quality monitoring across Punjab — click any city for detailed breakdown, sources, and active interventions
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-2 glass-card p-6 relative">
          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ background: "hsl(142, 71%, 45%)" }} />Good (0-50)</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ background: "hsl(45, 93%, 55%)" }} />Moderate (101-200)</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ background: "hsl(25, 95%, 53%)" }} />Poor (201-300)</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ background: "hsl(0, 72%, 51%)" }} />Very Poor (301-400)</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{ background: "hsl(330, 65%, 35%)" }} />Severe (400+)</span>
          </div>

          {/* SVG Map */}
          <div className="relative w-full" style={{ paddingBottom: "80%" }}>
            <svg viewBox="0 0 100 90" className="absolute inset-0 w-full h-full">
              {/* Punjab boundary (simplified) */}
              <path
                d="M 15 5 Q 35 2 55 5 Q 70 8 80 15 Q 88 25 85 40 Q 82 55 78 65 Q 72 75 60 80 Q 45 85 30 80 Q 18 75 12 65 Q 8 50 10 35 Q 12 18 15 5 Z"
                fill="hsl(210, 20%, 10%)"
                stroke="hsl(210, 15%, 25%)"
                strokeWidth="0.5"
              />

              {/* Grid lines */}
              {[20, 35, 50, 65].map((y) => (
                <line key={`h${y}`} x1="10" y1={y} x2="85" y2={y} stroke="hsl(210, 15%, 15%)" strokeWidth="0.2" strokeDasharray="2,2" />
              ))}
              {[25, 40, 55, 70].map((x) => (
                <line key={`v${x}`} x1={x} y1="5" x2={x} y2="80" stroke="hsl(210, 15%, 15%)" strokeWidth="0.2" strokeDasharray="2,2" />
              ))}

              {/* City markers */}
              {cityData.map((city) => {
                const level = getAQILevel(city.aqi);
                const isSelected = selectedCity?.name === city.name;
                return (
                  <g key={city.name} onClick={() => setSelectedCity(city)} className="cursor-pointer">
                    {/* Pulse ring */}
                    <circle
                      cx={city.x} cy={city.y} r={isSelected ? 5 : 3.5}
                      fill="none" stroke={level.color} strokeWidth="0.4"
                      opacity={pulse ? 0.3 : 0.7}
                      className="transition-all duration-1000"
                    />
                    {/* Main dot */}
                    <circle
                      cx={city.x} cy={city.y} r={isSelected ? 3.5 : 2.5}
                      fill={level.color}
                      stroke={isSelected ? "white" : "none"}
                      strokeWidth="0.5"
                      className="transition-all"
                    />
                    {/* Fire indicator */}
                    {city.fireCount > 50 && (
                      <text x={city.x + 3.5} y={city.y - 1} fontSize="3" fill="hsl(25, 95%, 53%)">🔥</text>
                    )}
                    {/* Factory indicator */}
                    {city.zone === "industrial" && (
                      <text x={city.x - 6} y={city.y - 1} fontSize="2.5" fill="hsl(210, 10%, 55%)">🏭</text>
                    )}
                    {/* City label */}
                    <text x={city.x} y={city.y - 4.5} textAnchor="middle" fontSize="2.8" fill="hsl(180, 15%, 85%)" fontWeight="600">{city.name}</text>
                    {/* AQI value */}
                    <text x={city.x} y={city.y + 5.5} textAnchor="middle" fontSize="2.5" fill={level.color} fontWeight="700" fontFamily="monospace">{city.aqi}</text>
                  </g>
                );
              })}

              {/* Wind arrows */}
              <g opacity="0.5">
                <text x="75" y="10" fontSize="2.2" fill="hsl(210, 10%, 55%)">➡️ NW, 12 km/h</text>
              </g>
            </svg>
          </div>

          {/* Active Alerts Summary */}
          <div className="mt-4 flex flex-wrap gap-2">
            {cityData.filter((c) => c.aqi > 300).map((c) => (
              <div key={c.name} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono" style={{ backgroundColor: `${getAQILevel(c.aqi).color}20`, color: getAQILevel(c.aqi).color }}>
                <AlertTriangle className="w-3 h-3" />
                {c.name}: {c.aqi} — {c.alerts[0]}
              </div>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="space-y-4">
          {selectedCity ? (
            <>
              {/* City Header */}
              <div className="glass-card p-5 glow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{selectedCity.name}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{selectedCity.lat}°N, {selectedCity.lng}°E</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold font-mono" style={{ color: getAQILevel(selectedCity.aqi).color }}>
                      {selectedCity.aqi}
                    </p>
                    <p className="text-xs font-semibold" style={{ color: getAQILevel(selectedCity.aqi).color }}>
                      {getAQILevel(selectedCity.aqi).label}
                    </p>
                  </div>
                </div>

                {/* Info row */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-secondary/50 rounded-lg p-2">
                    <Wind className="w-3.5 h-3.5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">Wind</p>
                    <p className="text-xs font-mono text-foreground">{selectedCity.windDir} {selectedCity.windSpeed}km/h</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-2">
                    <Flame className="w-3.5 h-3.5 mx-auto text-accent mb-1" />
                    <p className="text-xs text-muted-foreground">Fires</p>
                    <p className="text-xs font-mono text-foreground">{selectedCity.fireCount} today</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-2">
                    <Factory className="w-3.5 h-3.5 mx-auto text-muted-foreground mb-1" />
                    <p className="text-xs text-muted-foreground">Zone</p>
                    <p className="text-xs font-mono text-foreground capitalize">{selectedCity.zone}</p>
                  </div>
                </div>
              </div>

              {/* Source Breakdown */}
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-foreground mb-3">Pollution Sources</h4>
                <div className="space-y-2">
                  {selectedCity.sources.map((s) => (
                    <div key={s.label} className="flex items-center gap-2">
                      <span className="text-sm">{s.icon}</span>
                      <span className="text-xs text-muted-foreground w-20">{s.label}</span>
                      <div className="flex-1 h-4 rounded-full bg-secondary/50 overflow-hidden">
                        <div className="h-full rounded-full bg-primary/70 transition-all duration-700" style={{ width: `${s.pct}%` }} />
                      </div>
                      <span className="text-xs font-mono text-foreground w-8 text-right">{s.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Forecast */}
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-foreground mb-3">48h Forecast (CNN-LSTM)</h4>
                <div className="space-y-2">
                  {[
                    { label: "Now", value: selectedCity.aqi },
                    { label: "24h", value: selectedCity.forecast24h },
                    { label: "48h", value: selectedCity.forecast48h },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center justify-between bg-secondary/30 rounded-lg px-3 py-2">
                      <span className="text-xs text-muted-foreground">{f.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold font-mono" style={{ color: getAQILevel(f.value).color }}>{f.value}</span>
                        <span className="text-xs" style={{ color: getAQILevel(f.value).color }}>{getAQILevel(f.value).label}</span>
                      </div>
                    </div>
                  ))}
                  <p className="text-[10px] text-muted-foreground mt-2">
                    {selectedCity.forecast48h < selectedCity.aqi ? "📉 Improving — " : "📈 Worsening — "}
                    {selectedCity.forecast48h < selectedCity.aqi ? "Rain expected + policy enforcement" : "Low wind + high emissions"}
                  </p>
                </div>
              </div>

              {/* Active Alerts */}
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-foreground mb-3">Active Interventions</h4>
                <div className="space-y-1.5">
                  {selectedCity.alerts.map((alert, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className={`w-1.5 h-1.5 rounded-full ${alert.includes("RED") ? "bg-red-500" : alert.includes("YELLOW") ? "bg-yellow-500" : "bg-primary"}`} />
                      <span className="text-muted-foreground">{alert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-card p-8 text-center">
              <MapPin className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">Click a city on the map to view detailed AQI breakdown, pollution sources, and active interventions</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LiveAQIMap;

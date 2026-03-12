import { useState } from "react";
import { Factory, Flame, Car, TreePine, Shield, AlertTriangle, CheckCircle, Clock, Ban, Leaf, Coins, FileText, Building2, Truck } from "lucide-react";

type PolicyCategory = "industrial" | "stubble" | "vehicular" | "greening";

const policies: Record<PolicyCategory, {
  icon: typeof Factory;
  title: string;
  trigger: string;
  color: string;
  immediate: { action: string; status: "active" | "pending" | "planned" }[];
  shortTerm: { action: string; status: "active" | "pending" | "planned" }[];
  longTerm: { action: string; status: "active" | "pending" | "planned" }[];
  targetAreas: string[];
  impact: { metric: string; value: string }[];
}> = {
  industrial: {
    icon: Factory,
    title: "Industrial Zone Policy",
    trigger: "AQI > 350",
    color: "hsl(0, 72%, 55%)",
    immediate: [
      { action: "Shutdown non-essential units", status: "active" },
      { action: "Switch to cleaner fuel (PNG over coal)", status: "active" },
      { action: "Water sprinklers on site", status: "active" },
      { action: "Cover raw material stockyards", status: "pending" },
    ],
    shortTerm: [
      { action: "Reduce production to 60%", status: "active" },
      { action: "Mandatory air filters check", status: "pending" },
      { action: "Ban diesel generators", status: "active" },
      { action: "Night shift only (better dispersion)", status: "planned" },
    ],
    longTerm: [
      { action: "Install electrostatic precipitators", status: "planned" },
      { action: "Renewable energy transition (10% solar)", status: "planned" },
      { action: "Green belt (1 km radius, 10,000 trees)", status: "pending" },
      { action: "Real-time emission monitoring (CEMS)", status: "pending" },
    ],
    targetAreas: ["Ludhiana: Focal Point, Dhandari Kalan", "Mandi Gobindgarh: Steel cluster", "Jalandhar: Electroplating units"],
    impact: [{ metric: "AQI Drop", value: "-110 pts" }, { metric: "Cost", value: "₹8 Cr" }, { metric: "ROI", value: "6.2x" }],
  },
  stubble: {
    icon: Flame,
    title: "Stubble Burning Policy",
    trigger: "Oct-Nov, AQI > 300",
    color: "hsl(25, 95%, 53%)",
    immediate: [
      { action: "Subsidize Happy Seeder machines (₹10k/farmer)", status: "active" },
      { action: "Free in-situ decomposition spray", status: "active" },
      { action: "Awareness camps in villages", status: "active" },
      { action: "WhatsApp alerts to farmer groups", status: "active" },
    ],
    shortTerm: [
      { action: "NASA FIRMS satellite monitoring", status: "active" },
      { action: "Drone surveillance (500m resolution)", status: "pending" },
      { action: "Auto-penalty via geo-tagging", status: "planned" },
      { action: "₹15,000 fine per incident (1-2 hectares)", status: "active" },
    ],
    longTerm: [
      { action: "Stubble baling (₹1000/ton buyback)", status: "pending" },
      { action: "Bio-CNG plants (Bathinda, Sangrur)", status: "planned" },
      { action: "Mulching for soil health", status: "active" },
      { action: "Block MSP payment if repeated offender", status: "planned" },
    ],
    targetAreas: ["Bathinda, Mansa, Sangrur, Patiala", "1.2M hectares paddy area", "143 fire events detected today"],
    impact: [{ metric: "AQI Drop", value: "-105 pts" }, { metric: "Fires Reduced", value: "60%" }, { metric: "ROI", value: "8.5x" }],
  },
  vehicular: {
    icon: Car,
    title: "Vehicular Emission Policy",
    trigger: "AQI > 250",
    color: "hsl(45, 93%, 55%)",
    immediate: [
      { action: "Odd-Even rule (based on plate numbers)", status: "active" },
      { action: "Ban diesel vehicles >10 years old", status: "active" },
      { action: "No entry for trucks 6 AM - 10 PM", status: "pending" },
      { action: "Parking charges 4x in hotspots", status: "planned" },
    ],
    shortTerm: [
      { action: "50% discount on bus fares", status: "active" },
      { action: "Electric bus deployment (50 units)", status: "pending" },
      { action: "Vacuum cleaning of roads (dust control)", status: "active" },
      { action: "Anti-smog guns at 20 locations", status: "active" },
    ],
    longTerm: [
      { action: "EV charging stations (every 5 km)", status: "planned" },
      { action: "Scrappage policy (₹50k incentive)", status: "planned" },
      { action: "BS-VI compliance checks", status: "pending" },
      { action: "Dedicated cycle lanes", status: "planned" },
    ],
    targetAreas: ["Ludhiana (highest traffic density)", "Amritsar (border road traffic)", "Jalandhar (NH congestion)"],
    impact: [{ metric: "AQI Drop", value: "-25 pts" }, { metric: "Cost", value: "₹2 Cr" }, { metric: "ROI", value: "7.5x" }],
  },
  greening: {
    icon: TreePine,
    title: "Urban Greening & NBS",
    trigger: "Long-term (ongoing)",
    color: "hsl(142, 71%, 45%)",
    immediate: [
      { action: "Target: 10 million trees by 2027", status: "active" },
      { action: "Neem, Peepal (PM2.5 absorbers)", status: "active" },
      { action: "Ashoka, Arjun (dense canopy)", status: "active" },
      { action: "Bamboo plantations (fast-growing)", status: "pending" },
    ],
    shortTerm: [
      { action: "1 km green belt around industrial zones", status: "pending" },
      { action: "Tree cover along highways (10m width)", status: "planned" },
      { action: "School/college campuses (100 trees each)", status: "active" },
      { action: "Rooftop gardens (urban buildings)", status: "planned" },
    ],
    longTerm: [
      { action: "Geo-tagged plantation records", status: "active" },
      { action: "Survival rate tracking (AI + drones)", status: "planned" },
      { action: "Community ownership (adopt-a-tree)", status: "pending" },
      { action: "O₂ generation monitoring", status: "planned" },
    ],
    targetAreas: ["All Punjab districts", "Priority: Industrial buffer zones", "Highways and school campuses"],
    impact: [{ metric: "AQI Drop", value: "-15-20 pts" }, { metric: "Trees Planted", value: "2.4M/10M" }, { metric: "PM2.5 Absorbed", value: "24K tons/yr" }],
  },
};

const statusConfig = {
  active: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10", label: "Active" },
  pending: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10", label: "In Progress" },
  planned: { icon: AlertTriangle, color: "text-muted-foreground", bg: "bg-secondary/30", label: "Planned" },
};

const InterventionPolicy = () => {
  const [activePolicy, setActivePolicy] = useState<PolicyCategory>("industrial");
  const policy = policies[activePolicy];
  const Icon = policy.icon;

  return (
    <section className="container mx-auto px-6 py-16" id="interventions">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-mono">Agent 3 — Policy Engine</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Intervention <span className="text-gradient">Policy Recommendations</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          AI-driven, source-specific policies generated by Agent 3 — optimized for cost-benefit impact using reinforcement learning
        </p>
      </div>

      {/* Policy Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {(Object.entries(policies) as [PolicyCategory, typeof policies[PolicyCategory]][]).map(([key, p]) => {
          const TabIcon = p.icon;
          return (
            <button
              key={key}
              onClick={() => setActivePolicy(key)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                activePolicy === key
                  ? "text-foreground border-2"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
              style={activePolicy === key ? { borderColor: p.color, backgroundColor: `${p.color}10` } : undefined}
            >
              <TabIcon className="w-4 h-4" style={activePolicy === key ? { color: p.color } : undefined} />
              {p.title.split(" ").slice(0, 2).join(" ")}
            </button>
          );
        })}
      </div>

      {/* Policy Content */}
      <div className="space-y-6 animate-fade-up" key={activePolicy}>
        {/* Header + Impact */}
        <div className="glass-card p-6 glow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${policy.color}20` }}>
                <Icon className="w-6 h-6" style={{ color: policy.color }} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{policy.title}</h3>
                <p className="text-xs font-mono text-muted-foreground">Trigger: {policy.trigger}</p>
              </div>
            </div>
            <div className="flex gap-3">
              {policy.impact.map((m) => (
                <div key={m.metric} className="bg-secondary/50 rounded-lg px-4 py-2 text-center">
                  <p className="text-xs text-muted-foreground">{m.metric}</p>
                  <p className="text-lg font-bold font-mono" style={{ color: policy.color }}>{m.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Target Areas */}
          <div className="flex flex-wrap gap-2">
            {policy.targetAreas.map((area) => (
              <span key={area} className="text-xs px-3 py-1 rounded-full bg-secondary/50 text-muted-foreground">
                📍 {area}
              </span>
            ))}
          </div>
        </div>

        {/* Three Timeline Columns */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "Immediate (0-24h)", items: policy.immediate, icon: AlertTriangle, borderColor: "border-red-500/30" },
            { label: "Short-Term (1-7 days)", items: policy.shortTerm, icon: Clock, borderColor: "border-yellow-500/30" },
            { label: "Long-Term (1 month+)", items: policy.longTerm, icon: Leaf, borderColor: "border-green-500/30" },
          ].map(({ label, items, icon: TimeIcon, borderColor }) => (
            <div key={label} className={`glass-card p-5 border-t-2 ${borderColor}`}>
              <div className="flex items-center gap-2 mb-4">
                <TimeIcon className="w-4 h-4 text-muted-foreground" />
                <h4 className="text-sm font-semibold text-foreground">{label}</h4>
              </div>
              <div className="space-y-2.5">
                {items.map((item, i) => {
                  const status = statusConfig[item.status];
                  const StatusIcon = status.icon;
                  return (
                    <div key={i} className={`flex items-start gap-2 px-3 py-2 rounded-lg ${status.bg}`}>
                      <StatusIcon className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${status.color}`} />
                      <div className="flex-1">
                        <p className="text-xs text-foreground">{item.action}</p>
                      </div>
                      <span className={`text-[10px] font-mono ${status.color}`}>{status.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Auto-Generated Policy Brief */}
        <div className="glass-card p-6 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-primary" />
            <h4 className="text-base font-semibold text-foreground">Auto-Generated Policy Brief</h4>
            <span className="text-xs font-mono text-muted-foreground ml-auto">Sent to: Punjab Pollution Control Board</span>
          </div>
          <div className="bg-secondary/30 rounded-lg p-4 font-mono text-xs text-muted-foreground space-y-2">
            <p><span className="text-foreground">TO:</span> Chief Secretary, Punjab</p>
            <p><span className="text-foreground">SUBJECT:</span> Urgent Air Quality Action — {policy.title}</p>
            <p><span className="text-foreground">DATE:</span> {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</p>
            <p><span className="text-foreground">ALERT:</span> <span style={{ color: policy.color }}>■</span> {policy.trigger}</p>
            <div className="border-t border-border/50 pt-2 mt-2">
              <p className="text-foreground mb-1">ACTIONS REQUIRED:</p>
              {policy.immediate.slice(0, 3).map((a, i) => (
                <p key={i}>  {i + 1}. {a.action}</p>
              ))}
            </div>
            <div className="border-t border-border/50 pt-2 mt-2">
              <p className="text-foreground">EXPECTED OUTCOME:</p>
              <p>  • AQI reduction: {policy.impact[0].value} in 48 hours</p>
              <p>  • Cost: {policy.impact[1]?.value || "TBD"} (vs health impact savings)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterventionPolicy;

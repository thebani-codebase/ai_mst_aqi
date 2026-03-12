import HeroSection from "@/components/HeroSection";
import StickyNav from "@/components/StickyNav";
import MultiAgentPipeline from "@/components/MultiAgentPipeline";
import LiveAQIMap from "@/components/LiveAQIMap";
import CNNLSTMShowcase from "@/components/CNNLSTMShowcase";
import CityCards from "@/components/CityCards";
import TrendChart from "@/components/TrendChart";
import PollutantBreakdown from "@/components/PollutantBreakdown";
import AQIScale from "@/components/AQIScale";
import MLModelShowcase from "@/components/MLModelShowcase";
import InterventionPolicy from "@/components/InterventionPolicy";
import ImpactAnalysis from "@/components/ImpactAnalysis";
import AQIPredictor from "@/components/AQIPredictor";
import { Wind } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyNav />
      <HeroSection />
      <MultiAgentPipeline />
      <LiveAQIMap />
      <CityCards />
      <TrendChart />
      <PollutantBreakdown />
      <CNNLSTMShowcase />
      <AQIScale />
      <MLModelShowcase />
      <InterventionPolicy />
      <ImpactAnalysis />
      <div id="predictor">
        <AQIPredictor />
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Wind className="w-4 h-4 text-primary" />
            <span className="text-sm">Punjab AQI Intelligence Platform • Multi-Agent RL System</span>
          </div>
          <p className="text-xs text-muted-foreground">
            CNN-LSTM (R²=0.906) • 3 RL Agents • 78K+ hourly records • Patiala, Ludhiana, Bathinda + 3 more
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

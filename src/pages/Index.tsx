import HeroSection from "@/components/HeroSection";
import CityCards from "@/components/CityCards";
import TrendChart from "@/components/TrendChart";
import PollutantBreakdown from "@/components/PollutantBreakdown";
import AQIScale from "@/components/AQIScale";
import MLModelShowcase from "@/components/MLModelShowcase";
import AQIPredictor from "@/components/AQIPredictor";
import { Wind } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <CityCards />
      <TrendChart />
      <PollutantBreakdown />
      <AQIScale />
      <MLModelShowcase />
      <AQIPredictor />

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Wind className="w-4 h-4 text-primary" />
            <span className="text-sm">Punjab AQI Dashboard • Data: 2021–2023</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built with hourly monitoring data from Patiala, Ludhiana & Bathinda
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

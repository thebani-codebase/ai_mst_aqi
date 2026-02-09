import { cityOverviews, getAQIColor, getAQIBucket, getAQIEmoji } from "@/data/aqiData";
import { MapPin, TrendingUp, TrendingDown } from "lucide-react";

const CityCards = () => {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-foreground mb-2">City Overview</h2>
      <p className="text-muted-foreground mb-10">Average AQI across 2021–2023 for Punjab's monitored cities</p>

      <div className="grid md:grid-cols-3 gap-6">
        {cityOverviews.map((city) => {
          const bucket = getAQIBucket(city.avgAQI);
          const color = getAQIColor(city.avgAQI);
          const emoji = getAQIEmoji(city.avgAQI);

          return (
            <div
              key={city.city}
              className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">{city.city}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    {city.lat}°N, {city.lng}°E
                  </p>
                </div>
                <span className="text-3xl">{emoji}</span>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold font-mono" style={{ color }}>
                    {city.avgAQI.toFixed(0)}
                  </span>
                  <span className="text-sm font-medium" style={{ color }}>
                    {bucket}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Average AQI</p>
              </div>

              {/* AQI bar */}
              <div className="w-full h-2 rounded-full bg-secondary mb-4 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${Math.min(100, (city.avgAQI / 400) * 100)}%`,
                    background: `linear-gradient(90deg, hsl(142, 71%, 45%), ${color})`,
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-3 h-3 text-aqi-good" />
                  <span className="text-muted-foreground">Min:</span>
                  <span className="font-mono text-foreground">{city.minAQI}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3 h-3 text-aqi-poor" />
                  <span className="text-muted-foreground">Max:</span>
                  <span className="font-mono text-foreground">{city.maxAQI}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">PM2.5:</span>
                  <span className="font-mono text-foreground ml-1">{city.avgPM25}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">PM10:</span>
                  <span className="font-mono text-foreground ml-1">{city.avgPM10}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CityCards;

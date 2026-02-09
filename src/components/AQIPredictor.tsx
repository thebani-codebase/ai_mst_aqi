import { useState } from "react";
import { predictAQI, getAQIColor, getAQIBucket, getAQIEmoji } from "@/data/aqiData";
import { Calculator, RotateCcw } from "lucide-react";

const defaultValues = {
  pm25: 120,
  pm10: 190,
  no2: 35,
  so2: 15,
  co: 1.1,
  o3: 36,
  temp: 25,
  humidity: 60,
  windSpeed: 2.5,
};

const fields = [
  { key: "pm25", label: "PM2.5", unit: "µg/m³", min: 0, max: 500, step: 1 },
  { key: "pm10", label: "PM10", unit: "µg/m³", min: 0, max: 600, step: 1 },
  { key: "no2", label: "NO₂", unit: "µg/m³", min: 0, max: 200, step: 1 },
  { key: "so2", label: "SO₂", unit: "µg/m³", min: 0, max: 100, step: 0.5 },
  { key: "co", label: "CO", unit: "mg/m³", min: 0, max: 5, step: 0.1 },
  { key: "o3", label: "O₃", unit: "µg/m³", min: 0, max: 200, step: 1 },
  { key: "temp", label: "Temperature", unit: "°C", min: -5, max: 50, step: 0.5 },
  { key: "humidity", label: "Humidity", unit: "%", min: 0, max: 100, step: 1 },
  { key: "windSpeed", label: "Wind Speed", unit: "m/s", min: 0, max: 15, step: 0.1 },
] as const;

const AQIPredictor = () => {
  const [values, setValues] = useState(defaultValues);
  const [predicted, setPredicted] = useState<number | null>(null);

  const handlePredict = () => {
    const result = predictAQI(values);
    setPredicted(result);
  };

  const handleReset = () => {
    setValues(defaultValues);
    setPredicted(null);
  };

  return (
    <section className="container mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Try the <span className="text-gradient">AQI Predictor</span>
        </h2>
        <p className="text-muted-foreground">
          Simulates the Random Forest model — enter pollutant levels and weather conditions to estimate AQI
        </p>
        <p className="text-xs text-muted-foreground mt-1 font-mono">
          Based on RandomForestRegressor (R² = 0.912) trained on Punjab dataset
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="block text-sm text-muted-foreground mb-2">
                  {field.label} <span className="text-xs font-mono">({field.unit})</span>
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={values[field.key as keyof typeof values]}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, [field.key]: parseFloat(e.target.value) }))
                    }
                    className="flex-1 h-2 rounded-full appearance-none bg-secondary cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                  <span className="text-sm font-mono text-foreground w-14 text-right">
                    {values[field.key as keyof typeof values]}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handlePredict}
              className="flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold 
                hover:opacity-90 transition-all glow-sm"
            >
              <Calculator className="w-4 h-4" />
              Predict AQI
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-3 rounded-lg glass-card text-muted-foreground 
                hover:text-foreground transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Result */}
        {predicted !== null && (
          <div className="mt-8 glass-card p-8 text-center glow-md animate-fade-up">
            <p className="text-sm text-muted-foreground mb-2">Predicted AQI</p>
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className="text-6xl font-bold font-mono" style={{ color: getAQIColor(predicted) }}>
                {predicted}
              </span>
              <span className="text-5xl">{getAQIEmoji(predicted)}</span>
            </div>
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: getAQIColor(predicted),
                color: predicted <= 100 ? "hsl(210, 25%, 8%)" : "hsl(0, 0%, 100%)",
              }}
            >
              {getAQIBucket(predicted)}
            </span>
            <p className="text-xs text-muted-foreground mt-4 max-w-md mx-auto">
              This browser-based prediction approximates the trained Random Forest model using 
              Indian AQI sub-index calculations with weather adjustments. For production use, 
              the actual scikit-learn model (R² = 0.912, MAE = 7.63) is served via Python backend.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AQIPredictor;

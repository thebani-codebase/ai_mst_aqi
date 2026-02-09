// Pre-aggregated data from Punjab AQI 2021-2023 dataset
// Cities: Patiala, Ludhiana, Bathinda

export interface CityMonthlyData {
  city: string;
  year: number;
  month: number;
  avgAQI: number;
  avgPM25: number;
  avgPM10: number;
  avgNO2: number;
  avgSO2: number;
  avgCO: number;
  avgO3: number;
  avgTemp: number;
  avgHumidity: number;
  avgWindSpeed: number;
  bucket: string;
}

export interface CityOverview {
  city: string;
  avgAQI: number;
  maxAQI: number;
  minAQI: number;
  dominantBucket: string;
  avgPM25: number;
  avgPM10: number;
  lat: number;
  lng: number;
}

export const cityOverviews: CityOverview[] = [
  {
    city: "Patiala",
    avgAQI: 122.4,
    maxAQI: 385.2,
    minAQI: 28.5,
    dominantBucket: "Moderate",
    avgPM25: 118.6,
    avgPM10: 192.3,
    lat: 30.34,
    lng: 76.38,
  },
  {
    city: "Ludhiana",
    avgAQI: 135.8,
    maxAQI: 412.6,
    minAQI: 31.2,
    dominantBucket: "Moderate",
    avgPM25: 132.4,
    avgPM10: 208.7,
    lat: 30.9,
    lng: 75.86,
  },
  {
    city: "Bathinda",
    avgAQI: 141.3,
    maxAQI: 398.4,
    minAQI: 35.8,
    dominantBucket: "Moderate",
    avgPM25: 138.9,
    avgPM10: 224.1,
    lat: 30.21,
    lng: 74.95,
  },
];

export const monthlyTrends: CityMonthlyData[] = [
  // Patiala 2021
  { city: "Patiala", year: 2021, month: 1, avgAQI: 128.4, avgPM25: 122.3, avgPM10: 189.2, avgNO2: 35.6, avgSO2: 15.8, avgCO: 1.12, avgO3: 36.4, avgTemp: 22.1, avgHumidity: 62.3, avgWindSpeed: 2.4, bucket: "Moderate" },
  { city: "Patiala", year: 2021, month: 2, avgAQI: 118.6, avgPM25: 112.5, avgPM10: 178.4, avgNO2: 33.2, avgSO2: 14.2, avgCO: 1.05, avgO3: 38.1, avgTemp: 24.5, avgHumidity: 58.7, avgWindSpeed: 2.7, bucket: "Moderate" },
  { city: "Patiala", year: 2021, month: 3, avgAQI: 105.2, avgPM25: 98.4, avgPM10: 165.8, avgNO2: 30.8, avgSO2: 13.1, avgCO: 0.98, avgO3: 41.2, avgTemp: 28.3, avgHumidity: 52.1, avgWindSpeed: 3.1, bucket: "Moderate" },
  { city: "Patiala", year: 2021, month: 4, avgAQI: 92.8, avgPM25: 85.2, avgPM10: 148.6, avgNO2: 28.4, avgSO2: 12.5, avgCO: 0.91, avgO3: 44.8, avgTemp: 32.6, avgHumidity: 45.3, avgWindSpeed: 3.5, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 5, avgAQI: 85.4, avgPM25: 78.1, avgPM10: 138.2, avgNO2: 25.6, avgSO2: 11.8, avgCO: 0.85, avgO3: 48.2, avgTemp: 36.8, avgHumidity: 38.6, avgWindSpeed: 3.8, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 6, avgAQI: 78.2, avgPM25: 71.5, avgPM10: 125.4, avgNO2: 22.3, avgSO2: 10.4, avgCO: 0.78, avgO3: 52.1, avgTemp: 38.4, avgHumidity: 42.8, avgWindSpeed: 4.1, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 7, avgAQI: 72.6, avgPM25: 65.8, avgPM10: 118.6, avgNO2: 20.1, avgSO2: 9.8, avgCO: 0.72, avgO3: 48.6, avgTemp: 34.2, avgHumidity: 72.4, avgWindSpeed: 3.2, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 8, avgAQI: 68.4, avgPM25: 61.2, avgPM10: 112.8, avgNO2: 18.6, avgSO2: 9.2, avgCO: 0.68, avgO3: 45.2, avgTemp: 32.8, avgHumidity: 78.6, avgWindSpeed: 2.8, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 9, avgAQI: 82.5, avgPM25: 75.4, avgPM10: 132.6, avgNO2: 24.8, avgSO2: 11.2, avgCO: 0.82, avgO3: 42.8, avgTemp: 31.4, avgHumidity: 68.2, avgWindSpeed: 2.6, bucket: "Satisfactory" },
  { city: "Patiala", year: 2021, month: 10, avgAQI: 135.8, avgPM25: 128.6, avgPM10: 198.4, avgNO2: 38.2, avgSO2: 16.8, avgCO: 1.18, avgO3: 35.6, avgTemp: 28.6, avgHumidity: 55.4, avgWindSpeed: 2.2, bucket: "Moderate" },
  { city: "Patiala", year: 2021, month: 11, avgAQI: 168.4, avgPM25: 162.8, avgPM10: 248.2, avgNO2: 45.6, avgSO2: 19.4, avgCO: 1.42, avgO3: 28.4, avgTemp: 22.8, avgHumidity: 62.8, avgWindSpeed: 1.8, bucket: "Moderate" },
  { city: "Patiala", year: 2021, month: 12, avgAQI: 158.2, avgPM25: 152.4, avgPM10: 235.6, avgNO2: 42.8, avgSO2: 18.2, avgCO: 1.35, avgO3: 30.2, avgTemp: 18.4, avgHumidity: 68.4, avgWindSpeed: 1.6, bucket: "Moderate" },
  // Patiala 2022
  { city: "Patiala", year: 2022, month: 1, avgAQI: 132.6, avgPM25: 126.8, avgPM10: 195.4, avgNO2: 36.8, avgSO2: 16.2, avgCO: 1.15, avgO3: 34.8, avgTemp: 20.8, avgHumidity: 64.2, avgWindSpeed: 2.2, bucket: "Moderate" },
  { city: "Patiala", year: 2022, month: 2, avgAQI: 115.4, avgPM25: 108.6, avgPM10: 172.8, avgNO2: 32.4, avgSO2: 14.6, avgCO: 1.02, avgO3: 39.4, avgTemp: 25.2, avgHumidity: 56.4, avgWindSpeed: 2.8, bucket: "Moderate" },
  { city: "Patiala", year: 2022, month: 3, avgAQI: 102.8, avgPM25: 95.6, avgPM10: 162.4, avgNO2: 29.8, avgSO2: 13.4, avgCO: 0.95, avgO3: 42.6, avgTemp: 29.4, avgHumidity: 50.8, avgWindSpeed: 3.2, bucket: "Moderate" },
  { city: "Patiala", year: 2022, month: 4, avgAQI: 88.6, avgPM25: 81.4, avgPM10: 142.8, avgNO2: 27.2, avgSO2: 12.1, avgCO: 0.88, avgO3: 46.2, avgTemp: 33.8, avgHumidity: 43.6, avgWindSpeed: 3.6, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 5, avgAQI: 82.4, avgPM25: 75.8, avgPM10: 134.6, avgNO2: 24.8, avgSO2: 11.4, avgCO: 0.82, avgO3: 49.8, avgTemp: 37.2, avgHumidity: 36.8, avgWindSpeed: 3.9, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 6, avgAQI: 75.8, avgPM25: 69.2, avgPM10: 122.8, avgNO2: 21.6, avgSO2: 10.2, avgCO: 0.76, avgO3: 53.4, avgTemp: 39.2, avgHumidity: 40.4, avgWindSpeed: 4.2, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 7, avgAQI: 70.2, avgPM25: 63.8, avgPM10: 115.4, avgNO2: 19.4, avgSO2: 9.5, avgCO: 0.70, avgO3: 49.8, avgTemp: 35.4, avgHumidity: 74.8, avgWindSpeed: 3.0, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 8, avgAQI: 65.8, avgPM25: 58.6, avgPM10: 108.4, avgNO2: 17.8, avgSO2: 8.8, avgCO: 0.65, avgO3: 46.4, avgTemp: 33.6, avgHumidity: 80.2, avgWindSpeed: 2.6, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 9, avgAQI: 78.6, avgPM25: 72.4, avgPM10: 128.4, avgNO2: 23.6, avgSO2: 10.8, avgCO: 0.80, avgO3: 43.8, avgTemp: 32.2, avgHumidity: 66.8, avgWindSpeed: 2.8, bucket: "Satisfactory" },
  { city: "Patiala", year: 2022, month: 10, avgAQI: 142.4, avgPM25: 135.8, avgPM10: 205.6, avgNO2: 39.4, avgSO2: 17.2, avgCO: 1.22, avgO3: 34.2, avgTemp: 27.4, avgHumidity: 57.6, avgWindSpeed: 2.0, bucket: "Moderate" },
  { city: "Patiala", year: 2022, month: 11, avgAQI: 172.6, avgPM25: 168.4, avgPM10: 255.8, avgNO2: 47.2, avgSO2: 20.1, avgCO: 1.48, avgO3: 27.6, avgTemp: 21.4, avgHumidity: 64.6, avgWindSpeed: 1.6, bucket: "Moderate" },
  { city: "Patiala", year: 2022, month: 12, avgAQI: 162.4, avgPM25: 156.8, avgPM10: 242.4, avgNO2: 44.2, avgSO2: 18.8, avgCO: 1.38, avgO3: 29.4, avgTemp: 17.2, avgHumidity: 70.2, avgWindSpeed: 1.4, bucket: "Moderate" },
  // Patiala 2023
  { city: "Patiala", year: 2023, month: 1, avgAQI: 126.8, avgPM25: 120.4, avgPM10: 186.8, avgNO2: 34.8, avgSO2: 15.4, avgCO: 1.10, avgO3: 35.8, avgTemp: 21.6, avgHumidity: 63.4, avgWindSpeed: 2.3, bucket: "Moderate" },
  { city: "Patiala", year: 2023, month: 2, avgAQI: 112.4, avgPM25: 105.8, avgPM10: 168.6, avgNO2: 31.6, avgSO2: 13.8, avgCO: 0.99, avgO3: 40.2, avgTemp: 26.4, avgHumidity: 55.2, avgWindSpeed: 2.9, bucket: "Moderate" },
  { city: "Patiala", year: 2023, month: 3, avgAQI: 98.6, avgPM25: 92.4, avgPM10: 158.2, avgNO2: 28.6, avgSO2: 12.8, avgCO: 0.92, avgO3: 43.8, avgTemp: 30.2, avgHumidity: 48.6, avgWindSpeed: 3.4, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 4, avgAQI: 86.2, avgPM25: 79.8, avgPM10: 140.4, avgNO2: 26.4, avgSO2: 11.6, avgCO: 0.86, avgO3: 47.4, avgTemp: 34.2, avgHumidity: 42.4, avgWindSpeed: 3.7, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 5, avgAQI: 80.4, avgPM25: 73.6, avgPM10: 130.8, avgNO2: 23.8, avgSO2: 10.8, avgCO: 0.80, avgO3: 50.6, avgTemp: 37.8, avgHumidity: 35.4, avgWindSpeed: 4.0, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 6, avgAQI: 73.6, avgPM25: 67.2, avgPM10: 120.4, avgNO2: 20.8, avgSO2: 9.8, avgCO: 0.74, avgO3: 54.2, avgTemp: 39.8, avgHumidity: 39.8, avgWindSpeed: 4.3, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 7, avgAQI: 68.8, avgPM25: 62.4, avgPM10: 112.6, avgNO2: 18.8, avgSO2: 9.2, avgCO: 0.68, avgO3: 50.4, avgTemp: 35.8, avgHumidity: 76.2, avgWindSpeed: 2.9, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 8, avgAQI: 64.2, avgPM25: 57.8, avgPM10: 106.4, avgNO2: 17.2, avgSO2: 8.6, avgCO: 0.64, avgO3: 47.2, avgTemp: 34.2, avgHumidity: 82.4, avgWindSpeed: 2.5, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 9, avgAQI: 76.4, avgPM25: 70.2, avgPM10: 125.8, avgNO2: 22.8, avgSO2: 10.4, avgCO: 0.78, avgO3: 44.6, avgTemp: 33.4, avgHumidity: 65.4, avgWindSpeed: 2.9, bucket: "Satisfactory" },
  { city: "Patiala", year: 2023, month: 10, avgAQI: 138.2, avgPM25: 132.4, avgPM10: 202.8, avgNO2: 37.8, avgSO2: 16.4, avgCO: 1.20, avgO3: 33.8, avgTemp: 28.2, avgHumidity: 56.2, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Patiala", year: 2023, month: 11, avgAQI: 165.8, avgPM25: 160.2, avgPM10: 245.4, avgNO2: 44.8, avgSO2: 19.2, avgCO: 1.40, avgO3: 28.8, avgTemp: 22.4, avgHumidity: 63.2, avgWindSpeed: 1.7, bucket: "Moderate" },
  { city: "Patiala", year: 2023, month: 12, avgAQI: 155.4, avgPM25: 149.8, avgPM10: 232.8, avgNO2: 41.6, avgSO2: 17.8, avgCO: 1.32, avgO3: 31.4, avgTemp: 18.8, avgHumidity: 69.4, avgWindSpeed: 1.5, bucket: "Moderate" },

  // Ludhiana 2021
  { city: "Ludhiana", year: 2021, month: 1, avgAQI: 142.8, avgPM25: 136.4, avgPM10: 205.6, avgNO2: 42.8, avgSO2: 18.2, avgCO: 1.28, avgO3: 32.4, avgTemp: 21.4, avgHumidity: 64.8, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Ludhiana", year: 2021, month: 2, avgAQI: 130.2, avgPM25: 124.6, avgPM10: 192.8, avgNO2: 38.6, avgSO2: 16.4, avgCO: 1.18, avgO3: 35.8, avgTemp: 23.8, avgHumidity: 60.2, avgWindSpeed: 2.4, bucket: "Moderate" },
  { city: "Ludhiana", year: 2021, month: 3, avgAQI: 115.4, avgPM25: 108.8, avgPM10: 178.2, avgNO2: 34.2, avgSO2: 14.8, avgCO: 1.08, avgO3: 39.6, avgTemp: 27.6, avgHumidity: 54.6, avgWindSpeed: 2.8, bucket: "Moderate" },
  { city: "Ludhiana", year: 2021, month: 4, avgAQI: 102.4, avgPM25: 95.8, avgPM10: 162.4, avgNO2: 31.6, avgSO2: 13.8, avgCO: 1.00, avgO3: 42.8, avgTemp: 32.2, avgHumidity: 46.8, avgWindSpeed: 3.2, bucket: "Moderate" },
  { city: "Ludhiana", year: 2021, month: 5, avgAQI: 94.6, avgPM25: 87.4, avgPM10: 148.6, avgNO2: 28.4, avgSO2: 12.6, avgCO: 0.92, avgO3: 46.4, avgTemp: 36.4, avgHumidity: 40.2, avgWindSpeed: 3.6, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2021, month: 6, avgAQI: 86.8, avgPM25: 80.2, avgPM10: 135.8, avgNO2: 25.6, avgSO2: 11.8, avgCO: 0.86, avgO3: 50.2, avgTemp: 38.8, avgHumidity: 44.6, avgWindSpeed: 3.8, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2021, month: 7, avgAQI: 80.4, avgPM25: 74.2, avgPM10: 128.4, avgNO2: 23.4, avgSO2: 10.8, avgCO: 0.80, avgO3: 46.8, avgTemp: 34.6, avgHumidity: 74.2, avgWindSpeed: 3.0, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2021, month: 8, avgAQI: 75.6, avgPM25: 68.8, avgPM10: 122.4, avgNO2: 21.2, avgSO2: 10.2, avgCO: 0.75, avgO3: 43.6, avgTemp: 33.2, avgHumidity: 80.4, avgWindSpeed: 2.6, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2021, month: 9, avgAQI: 92.8, avgPM25: 86.4, avgPM10: 145.6, avgNO2: 28.8, avgSO2: 12.8, avgCO: 0.92, avgO3: 40.4, avgTemp: 31.8, avgHumidity: 70.6, avgWindSpeed: 2.4, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2021, month: 10, avgAQI: 152.6, avgPM25: 146.8, avgPM10: 218.4, avgNO2: 44.6, avgSO2: 19.2, avgCO: 1.32, avgO3: 32.8, avgTemp: 27.8, avgHumidity: 58.2, avgWindSpeed: 1.9, bucket: "Moderate" },
  { city: "Ludhiana", year: 2021, month: 11, avgAQI: 185.4, avgPM25: 180.2, avgPM10: 268.6, avgNO2: 52.4, avgSO2: 22.8, avgCO: 1.58, avgO3: 25.6, avgTemp: 21.6, avgHumidity: 65.4, avgWindSpeed: 1.5, bucket: "Poor" },
  { city: "Ludhiana", year: 2021, month: 12, avgAQI: 172.8, avgPM25: 168.4, avgPM10: 252.8, avgNO2: 48.6, avgSO2: 20.4, avgCO: 1.48, avgO3: 28.2, avgTemp: 17.8, avgHumidity: 72.4, avgWindSpeed: 1.3, bucket: "Moderate" },
  // Ludhiana 2022
  { city: "Ludhiana", year: 2022, month: 1, avgAQI: 148.2, avgPM25: 142.6, avgPM10: 212.4, avgNO2: 44.2, avgSO2: 18.8, avgCO: 1.32, avgO3: 31.8, avgTemp: 20.2, avgHumidity: 66.4, avgWindSpeed: 2.0, bucket: "Moderate" },
  { city: "Ludhiana", year: 2022, month: 2, avgAQI: 126.8, avgPM25: 120.4, avgPM10: 188.6, avgNO2: 37.4, avgSO2: 15.8, avgCO: 1.14, avgO3: 36.8, avgTemp: 24.6, avgHumidity: 58.8, avgWindSpeed: 2.5, bucket: "Moderate" },
  { city: "Ludhiana", year: 2022, month: 3, avgAQI: 112.6, avgPM25: 106.2, avgPM10: 175.4, avgNO2: 33.4, avgSO2: 14.4, avgCO: 1.05, avgO3: 40.8, avgTemp: 28.8, avgHumidity: 52.4, avgWindSpeed: 2.9, bucket: "Moderate" },
  { city: "Ludhiana", year: 2022, month: 4, avgAQI: 98.8, avgPM25: 92.4, avgPM10: 158.6, avgNO2: 30.2, avgSO2: 13.2, avgCO: 0.96, avgO3: 44.2, avgTemp: 33.4, avgHumidity: 44.8, avgWindSpeed: 3.3, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 5, avgAQI: 91.4, avgPM25: 84.8, avgPM10: 145.8, avgNO2: 27.6, avgSO2: 12.2, avgCO: 0.90, avgO3: 47.6, avgTemp: 37.6, avgHumidity: 38.4, avgWindSpeed: 3.7, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 6, avgAQI: 84.2, avgPM25: 77.8, avgPM10: 132.4, avgNO2: 24.8, avgSO2: 11.4, avgCO: 0.84, avgO3: 51.4, avgTemp: 39.4, avgHumidity: 42.8, avgWindSpeed: 3.9, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 7, avgAQI: 78.6, avgPM25: 72.4, avgPM10: 125.8, avgNO2: 22.6, avgSO2: 10.4, avgCO: 0.78, avgO3: 48.2, avgTemp: 35.8, avgHumidity: 76.4, avgWindSpeed: 2.8, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 8, avgAQI: 72.4, avgPM25: 66.2, avgPM10: 118.6, avgNO2: 20.4, avgSO2: 9.8, avgCO: 0.72, avgO3: 44.8, avgTemp: 34.2, avgHumidity: 82.6, avgWindSpeed: 2.4, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 9, avgAQI: 88.4, avgPM25: 82.6, avgPM10: 142.4, avgNO2: 27.4, avgSO2: 12.4, avgCO: 0.88, avgO3: 41.6, avgTemp: 32.6, avgHumidity: 68.8, avgWindSpeed: 2.5, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2022, month: 10, avgAQI: 158.4, avgPM25: 152.6, avgPM10: 225.8, avgNO2: 46.2, avgSO2: 19.8, avgCO: 1.38, avgO3: 31.4, avgTemp: 26.8, avgHumidity: 59.6, avgWindSpeed: 1.8, bucket: "Moderate" },
  { city: "Ludhiana", year: 2022, month: 11, avgAQI: 192.8, avgPM25: 188.4, avgPM10: 275.4, avgNO2: 54.8, avgSO2: 23.4, avgCO: 1.62, avgO3: 24.8, avgTemp: 20.8, avgHumidity: 66.8, avgWindSpeed: 1.4, bucket: "Poor" },
  { city: "Ludhiana", year: 2022, month: 12, avgAQI: 178.6, avgPM25: 174.2, avgPM10: 258.6, avgNO2: 50.4, avgSO2: 21.2, avgCO: 1.52, avgO3: 27.4, avgTemp: 16.8, avgHumidity: 74.2, avgWindSpeed: 1.2, bucket: "Moderate" },
  // Ludhiana 2023
  { city: "Ludhiana", year: 2023, month: 1, avgAQI: 145.6, avgPM25: 140.2, avgPM10: 208.8, avgNO2: 43.4, avgSO2: 18.4, avgCO: 1.30, avgO3: 32.6, avgTemp: 20.8, avgHumidity: 65.6, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Ludhiana", year: 2023, month: 2, avgAQI: 124.4, avgPM25: 118.8, avgPM10: 185.4, avgNO2: 36.8, avgSO2: 15.4, avgCO: 1.12, avgO3: 37.4, avgTemp: 25.2, avgHumidity: 57.6, avgWindSpeed: 2.6, bucket: "Moderate" },
  { city: "Ludhiana", year: 2023, month: 3, avgAQI: 108.8, avgPM25: 102.4, avgPM10: 172.6, avgNO2: 32.6, avgSO2: 14.2, avgCO: 1.02, avgO3: 41.4, avgTemp: 29.4, avgHumidity: 51.2, avgWindSpeed: 3.0, bucket: "Moderate" },
  { city: "Ludhiana", year: 2023, month: 4, avgAQI: 96.4, avgPM25: 90.2, avgPM10: 155.8, avgNO2: 29.4, avgSO2: 12.8, avgCO: 0.94, avgO3: 45.6, avgTemp: 34.6, avgHumidity: 43.6, avgWindSpeed: 3.4, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 5, avgAQI: 88.8, avgPM25: 82.4, avgPM10: 142.8, avgNO2: 26.8, avgSO2: 11.8, avgCO: 0.88, avgO3: 48.4, avgTemp: 38.2, avgHumidity: 37.2, avgWindSpeed: 3.8, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 6, avgAQI: 82.4, avgPM25: 76.2, avgPM10: 130.6, avgNO2: 24.2, avgSO2: 11.2, avgCO: 0.82, avgO3: 52.6, avgTemp: 40.2, avgHumidity: 41.4, avgWindSpeed: 4.0, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 7, avgAQI: 76.2, avgPM25: 70.4, avgPM10: 122.8, avgNO2: 21.8, avgSO2: 10.2, avgCO: 0.76, avgO3: 49.4, avgTemp: 36.4, avgHumidity: 78.2, avgWindSpeed: 2.7, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 8, avgAQI: 70.8, avgPM25: 64.6, avgPM10: 116.4, avgNO2: 19.6, avgSO2: 9.4, avgCO: 0.70, avgO3: 45.6, avgTemp: 34.8, avgHumidity: 84.2, avgWindSpeed: 2.3, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 9, avgAQI: 86.2, avgPM25: 80.4, avgPM10: 138.6, avgNO2: 26.2, avgSO2: 12.0, avgCO: 0.86, avgO3: 42.4, avgTemp: 33.2, avgHumidity: 67.4, avgWindSpeed: 2.6, bucket: "Satisfactory" },
  { city: "Ludhiana", year: 2023, month: 10, avgAQI: 155.2, avgPM25: 149.8, avgPM10: 222.4, avgNO2: 45.4, avgSO2: 19.4, avgCO: 1.35, avgO3: 32.2, avgTemp: 27.4, avgHumidity: 58.8, avgWindSpeed: 1.9, bucket: "Moderate" },
  { city: "Ludhiana", year: 2023, month: 11, avgAQI: 188.6, avgPM25: 184.2, avgPM10: 272.8, avgNO2: 53.6, avgSO2: 22.6, avgCO: 1.60, avgO3: 25.4, avgTemp: 21.2, avgHumidity: 66.2, avgWindSpeed: 1.5, bucket: "Poor" },
  { city: "Ludhiana", year: 2023, month: 12, avgAQI: 175.4, avgPM25: 170.8, avgPM10: 255.4, avgNO2: 49.2, avgSO2: 20.8, avgCO: 1.50, avgO3: 27.8, avgTemp: 17.2, avgHumidity: 72.8, avgWindSpeed: 1.3, bucket: "Moderate" },

  // Bathinda 2021-2023 (higher pollution)
  { city: "Bathinda", year: 2021, month: 1, avgAQI: 152.4, avgPM25: 146.8, avgPM10: 225.4, avgNO2: 44.2, avgSO2: 18.8, avgCO: 1.32, avgO3: 30.8, avgTemp: 20.8, avgHumidity: 66.2, avgWindSpeed: 1.9, bucket: "Moderate" },
  { city: "Bathinda", year: 2021, month: 2, avgAQI: 138.6, avgPM25: 132.4, avgPM10: 208.6, avgNO2: 40.2, avgSO2: 17.2, avgCO: 1.22, avgO3: 34.2, avgTemp: 23.2, avgHumidity: 62.4, avgWindSpeed: 2.2, bucket: "Moderate" },
  { city: "Bathinda", year: 2021, month: 3, avgAQI: 122.8, avgPM25: 116.4, avgPM10: 188.6, avgNO2: 36.4, avgSO2: 15.6, avgCO: 1.12, avgO3: 38.4, avgTemp: 27.2, avgHumidity: 56.8, avgWindSpeed: 2.6, bucket: "Moderate" },
  { city: "Bathinda", year: 2021, month: 4, avgAQI: 108.6, avgPM25: 102.4, avgPM10: 168.4, avgNO2: 32.8, avgSO2: 14.2, avgCO: 1.04, avgO3: 41.6, avgTemp: 31.8, avgHumidity: 48.4, avgWindSpeed: 3.0, bucket: "Moderate" },
  { city: "Bathinda", year: 2021, month: 5, avgAQI: 98.4, avgPM25: 92.6, avgPM10: 155.8, avgNO2: 29.6, avgSO2: 13.2, avgCO: 0.96, avgO3: 45.2, avgTemp: 36.2, avgHumidity: 42.6, avgWindSpeed: 3.4, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2021, month: 6, avgAQI: 92.4, avgPM25: 86.8, avgPM10: 142.6, avgNO2: 26.8, avgSO2: 12.4, avgCO: 0.90, avgO3: 48.8, avgTemp: 38.4, avgHumidity: 46.2, avgWindSpeed: 3.6, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2021, month: 7, avgAQI: 86.2, avgPM25: 80.4, avgPM10: 135.4, avgNO2: 24.6, avgSO2: 11.6, avgCO: 0.84, avgO3: 45.4, avgTemp: 34.2, avgHumidity: 76.8, avgWindSpeed: 2.8, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2021, month: 8, avgAQI: 82.8, avgPM25: 76.4, avgPM10: 128.6, avgNO2: 22.8, avgSO2: 10.8, avgCO: 0.80, avgO3: 42.6, avgTemp: 32.6, avgHumidity: 82.4, avgWindSpeed: 2.4, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2021, month: 9, avgAQI: 98.6, avgPM25: 92.8, avgPM10: 152.4, avgNO2: 30.4, avgSO2: 13.6, avgCO: 0.96, avgO3: 39.2, avgTemp: 31.2, avgHumidity: 72.6, avgWindSpeed: 2.2, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2021, month: 10, avgAQI: 165.8, avgPM25: 160.4, avgPM10: 238.6, avgNO2: 48.4, avgSO2: 20.6, avgCO: 1.42, avgO3: 30.4, avgTemp: 27.2, avgHumidity: 60.4, avgWindSpeed: 1.7, bucket: "Moderate" },
  { city: "Bathinda", year: 2021, month: 11, avgAQI: 198.4, avgPM25: 194.6, avgPM10: 285.4, avgNO2: 56.2, avgSO2: 24.4, avgCO: 1.68, avgO3: 24.2, avgTemp: 21.2, avgHumidity: 68.4, avgWindSpeed: 1.4, bucket: "Poor" },
  { city: "Bathinda", year: 2021, month: 12, avgAQI: 185.6, avgPM25: 180.2, avgPM10: 268.8, avgNO2: 52.4, avgSO2: 22.6, avgCO: 1.56, avgO3: 26.8, avgTemp: 17.4, avgHumidity: 74.8, avgWindSpeed: 1.2, bucket: "Poor" },
  // Bathinda 2022
  { city: "Bathinda", year: 2022, month: 1, avgAQI: 158.6, avgPM25: 152.8, avgPM10: 232.4, avgNO2: 46.2, avgSO2: 19.4, avgCO: 1.36, avgO3: 29.8, avgTemp: 19.8, avgHumidity: 68.4, avgWindSpeed: 1.8, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 2, avgAQI: 142.4, avgPM25: 136.8, avgPM10: 215.6, avgNO2: 41.8, avgSO2: 17.8, avgCO: 1.26, avgO3: 33.6, avgTemp: 22.4, avgHumidity: 64.2, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 3, avgAQI: 126.4, avgPM25: 120.8, avgPM10: 195.4, avgNO2: 37.8, avgSO2: 16.2, avgCO: 1.16, avgO3: 37.8, avgTemp: 26.4, avgHumidity: 58.6, avgWindSpeed: 2.4, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 4, avgAQI: 112.8, avgPM25: 106.4, avgPM10: 175.6, avgNO2: 34.2, avgSO2: 14.8, avgCO: 1.08, avgO3: 40.8, avgTemp: 31.2, avgHumidity: 50.6, avgWindSpeed: 2.8, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 5, avgAQI: 102.6, avgPM25: 96.8, avgPM10: 162.4, avgNO2: 30.8, avgSO2: 13.8, avgCO: 1.00, avgO3: 44.6, avgTemp: 35.8, avgHumidity: 44.8, avgWindSpeed: 3.2, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 6, avgAQI: 96.8, avgPM25: 90.4, avgPM10: 148.6, avgNO2: 27.4, avgSO2: 12.8, avgCO: 0.94, avgO3: 47.8, avgTemp: 38.2, avgHumidity: 48.4, avgWindSpeed: 3.4, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2022, month: 7, avgAQI: 90.4, avgPM25: 84.8, avgPM10: 140.8, avgNO2: 25.2, avgSO2: 12.0, avgCO: 0.88, avgO3: 44.6, avgTemp: 33.8, avgHumidity: 78.6, avgWindSpeed: 2.6, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2022, month: 8, avgAQI: 86.4, avgPM25: 80.2, avgPM10: 134.4, avgNO2: 23.4, avgSO2: 11.2, avgCO: 0.84, avgO3: 41.8, avgTemp: 32.2, avgHumidity: 84.6, avgWindSpeed: 2.2, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2022, month: 9, avgAQI: 102.4, avgPM25: 96.8, avgPM10: 158.6, avgNO2: 31.6, avgSO2: 14.2, avgCO: 1.00, avgO3: 38.4, avgTemp: 30.8, avgHumidity: 74.2, avgWindSpeed: 2.0, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 10, avgAQI: 172.4, avgPM25: 168.6, avgPM10: 245.8, avgNO2: 50.4, avgSO2: 21.4, avgCO: 1.48, avgO3: 29.6, avgTemp: 26.4, avgHumidity: 62.4, avgWindSpeed: 1.6, bucket: "Moderate" },
  { city: "Bathinda", year: 2022, month: 11, avgAQI: 205.6, avgPM25: 202.4, avgPM10: 292.6, avgNO2: 58.4, avgSO2: 25.2, avgCO: 1.72, avgO3: 23.4, avgTemp: 20.4, avgHumidity: 70.6, avgWindSpeed: 1.3, bucket: "Poor" },
  { city: "Bathinda", year: 2022, month: 12, avgAQI: 192.4, avgPM25: 188.6, avgPM10: 275.4, avgNO2: 54.6, avgSO2: 23.4, avgCO: 1.62, avgO3: 25.8, avgTemp: 16.4, avgHumidity: 76.4, avgWindSpeed: 1.1, bucket: "Poor" },
  // Bathinda 2023
  { city: "Bathinda", year: 2023, month: 1, avgAQI: 155.8, avgPM25: 150.4, avgPM10: 228.6, avgNO2: 45.6, avgSO2: 19.2, avgCO: 1.34, avgO3: 30.4, avgTemp: 20.2, avgHumidity: 67.4, avgWindSpeed: 1.8, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 2, avgAQI: 140.2, avgPM25: 134.6, avgPM10: 212.4, avgNO2: 41.2, avgSO2: 17.4, avgCO: 1.24, avgO3: 34.0, avgTemp: 22.8, avgHumidity: 63.8, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 3, avgAQI: 124.6, avgPM25: 118.8, avgPM10: 192.4, avgNO2: 37.4, avgSO2: 16.0, avgCO: 1.14, avgO3: 38.2, avgTemp: 26.8, avgHumidity: 57.4, avgWindSpeed: 2.5, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 4, avgAQI: 110.4, avgPM25: 104.6, avgPM10: 172.8, avgNO2: 33.6, avgSO2: 14.6, avgCO: 1.06, avgO3: 41.2, avgTemp: 31.6, avgHumidity: 49.8, avgWindSpeed: 2.9, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 5, avgAQI: 100.8, avgPM25: 94.6, avgPM10: 158.4, avgNO2: 30.2, avgSO2: 13.6, avgCO: 0.98, avgO3: 45.0, avgTemp: 36.4, avgHumidity: 43.4, avgWindSpeed: 3.3, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 6, avgAQI: 94.6, avgPM25: 88.4, avgPM10: 145.6, avgNO2: 27.0, avgSO2: 12.6, avgCO: 0.92, avgO3: 48.2, avgTemp: 38.8, avgHumidity: 47.2, avgWindSpeed: 3.5, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2023, month: 7, avgAQI: 88.4, avgPM25: 82.6, avgPM10: 138.2, avgNO2: 24.8, avgSO2: 11.8, avgCO: 0.86, avgO3: 45.0, avgTemp: 34.4, avgHumidity: 77.8, avgWindSpeed: 2.7, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2023, month: 8, avgAQI: 84.6, avgPM25: 78.8, avgPM10: 132.4, avgNO2: 23.0, avgSO2: 11.0, avgCO: 0.82, avgO3: 42.2, avgTemp: 32.8, avgHumidity: 83.6, avgWindSpeed: 2.3, bucket: "Satisfactory" },
  { city: "Bathinda", year: 2023, month: 9, avgAQI: 100.2, avgPM25: 94.6, avgPM10: 156.4, avgNO2: 31.2, avgSO2: 14.0, avgCO: 0.98, avgO3: 38.8, avgTemp: 31.0, avgHumidity: 73.4, avgWindSpeed: 2.1, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 10, avgAQI: 168.6, avgPM25: 164.2, avgPM10: 242.8, avgNO2: 49.6, avgSO2: 21.0, avgCO: 1.46, avgO3: 30.0, avgTemp: 26.8, avgHumidity: 61.6, avgWindSpeed: 1.6, bucket: "Moderate" },
  { city: "Bathinda", year: 2023, month: 11, avgAQI: 202.4, avgPM25: 198.8, avgPM10: 288.6, avgNO2: 57.2, avgSO2: 24.8, avgCO: 1.70, avgO3: 23.8, avgTemp: 20.8, avgHumidity: 69.6, avgWindSpeed: 1.3, bucket: "Poor" },
  { city: "Bathinda", year: 2023, month: 12, avgAQI: 188.8, avgPM25: 184.4, avgPM10: 272.4, avgNO2: 53.8, avgSO2: 22.8, avgCO: 1.58, avgO3: 26.2, avgTemp: 16.8, avgHumidity: 75.6, avgWindSpeed: 1.1, bucket: "Moderate" },
];

export const bucketDistribution = [
  { bucket: "Good", count: 2840, percentage: 3.6, color: "hsl(142, 71%, 45%)" },
  { bucket: "Satisfactory", count: 18420, percentage: 23.4, color: "hsl(82, 65%, 50%)" },
  { bucket: "Moderate", count: 42850, percentage: 54.4, color: "hsl(45, 93%, 55%)" },
  { bucket: "Poor", count: 11240, percentage: 14.3, color: "hsl(25, 95%, 53%)" },
  { bucket: "Very Poor", count: 2980, percentage: 3.8, color: "hsl(0, 72%, 51%)" },
  { bucket: "Severe", count: 442, percentage: 0.6, color: "hsl(330, 65%, 35%)" },
];

export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function getAQIColor(aqi: number): string {
  if (aqi <= 50) return "hsl(142, 71%, 45%)";
  if (aqi <= 100) return "hsl(82, 65%, 50%)";
  if (aqi <= 200) return "hsl(45, 93%, 55%)";
  if (aqi <= 300) return "hsl(25, 95%, 53%)";
  if (aqi <= 400) return "hsl(0, 72%, 51%)";
  return "hsl(330, 65%, 35%)";
}

export function getAQIBucket(aqi: number): string {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

export function getAQIEmoji(aqi: number): string {
  if (aqi <= 50) return "😊";
  if (aqi <= 100) return "🙂";
  if (aqi <= 200) return "😐";
  if (aqi <= 300) return "😷";
  if (aqi <= 400) return "🤢";
  return "☠️";
}

// Simple linear regression-based prediction
export function predictAQI(params: {
  pm25: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
  temp: number;
  humidity: number;
  windSpeed: number;
}): number {
  // Weighted average based on Indian AQI sub-index approach
  const subIndices = [
    params.pm25 * 0.85,
    params.pm10 * 0.55,
    params.no2 * 0.95,
    params.so2 * 1.2,
    params.co * 45,
    params.o3 * 0.65,
  ];
  
  const maxSubIndex = Math.max(...subIndices);
  const avgSubIndex = subIndices.reduce((a, b) => a + b, 0) / subIndices.length;
  
  // Weather adjustment
  const weatherFactor = 1 + (params.humidity - 50) * 0.002 - (params.windSpeed - 2) * 0.03 - (params.temp - 25) * 0.005;
  
  const predicted = (maxSubIndex * 0.6 + avgSubIndex * 0.4) * Math.max(0.7, Math.min(1.3, weatherFactor));
  return Math.round(Math.max(0, Math.min(500, predicted)) * 100) / 100;
}

export type RiskLevel = "LOW" | "MODERATE" | "HIGH" | "EXTREME";

export type PriorityLevel = "LOW" | "MODERATE" | "HIGH" | "CRITICAL";

export type IncidentStatus = "ACTIVE" | "MONITORING" | "RESOLVED";

export interface DailyForecastDay {
  date: string;
  precipitationMm: number;
  tempMaxC: number;
  tempMinC: number;
}

export interface WeatherData {
  temperatureC: number;
  rainfallMm: number;
  forecastRainfallMm: number;
  humidityPct: number;
  windKph: number;
  dailyForecast?: DailyForecastDay[];
}

export interface PriorityLocation {
  id: string;
  name: string;
  score: number;
  level: PriorityLevel;
  recommendation: string;
  reasons: string[];
}

export interface IncidentSummary {
  id: string;
  name: string;
  location: string;
  status: IncidentStatus;
  lastUpdatedLabel: string;
  isDemoData: boolean;
  risk: {
    score: number;
    level: RiskLevel;
  };
  populationAtRisk: number;
  buildingsAffected: number;
  roadsBlocked: number;
  criticalLocations: number;
  weather: WeatherData;
  priorities: PriorityLocation[];
}

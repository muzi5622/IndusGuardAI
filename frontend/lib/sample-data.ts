import type { IncidentSummary } from "./types";

/**
 * No incident/weather/priority API exists yet (backend only exposes
 * /api/health at this stage). This fixture stands in until that
 * component is built — kept obviously labeled per the spec's fallback
 * rule (never present demo data as if it were live).
 */
export const SAMPLE_INCIDENT: IncidentSummary = {
  id: "INC-001",
  name: "Swat Flood Incident",
  location: "Swat, Pakistan",
  status: "ACTIVE",
  lastUpdatedLabel: "Aug 16, 2026 · 14:32 UTC",
  isDemoData: true,
  risk: {
    score: 87,
    level: "EXTREME",
  },
  populationAtRisk: 12450,
  buildingsAffected: 487,
  roadsBlocked: 19,
  criticalLocations: 4,
  weather: {
    temperatureC: 24,
    rainfallMm: 142,
    forecastRainfallMm: 88,
    humidityPct: 78,
    windKph: 18,
  },
  priorities: [
    {
      id: "village-a",
      name: "Village A",
      score: 98,
      level: "CRITICAL",
      recommendation: "Immediate rescue recommended",
      reasons: [
        "Severe flood conditions",
        "4,200 people at risk",
        "Main access road blocked",
        "Hospital access limited",
        "School inside affected zone",
      ],
    },
    {
      id: "village-b",
      name: "Village B",
      score: 81,
      level: "HIGH",
      recommendation: "Priority rescue and resource staging",
      reasons: ["High flood severity", "Partial road access", "Elevated population density"],
    },
    {
      id: "village-c",
      name: "Village C",
      score: 64,
      level: "MODERATE",
      recommendation: "Monitor closely, prepare resources",
      reasons: ["Moderate flood exposure", "Road access intact"],
    },
  ],
};

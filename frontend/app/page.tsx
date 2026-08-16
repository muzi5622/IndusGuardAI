import { Building2, MapPinX, ShieldAlert, Users } from "lucide-react";
import { Header } from "@/components/dashboard/Header";
import { HeroRiskCard } from "@/components/dashboard/HeroRiskCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { MapPanel } from "@/components/dashboard/MapPanel";
import { WeatherPanel } from "@/components/dashboard/WeatherPanel";
import { PriorityPanel } from "@/components/dashboard/PriorityPanel";
import { SAMPLE_INCIDENT } from "@/lib/sample-data";
import { AreaProvider } from "@/lib/area-context";

export default function Home() {
  const incident = SAMPLE_INCIDENT;

  return (
    <AreaProvider>
      <div className="flex flex-1 flex-col">
        <Header incident={incident} />

        <main className="grid flex-1 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-12 lg:gap-5 lg:p-8">
          {/* Primary column: risk + core stats + map */}
          <div className="flex flex-col gap-4 lg:col-span-8 lg:gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 lg:gap-5">
              <div className="sm:col-span-2">
                <HeroRiskCard score={incident.risk.score} level={incident.risk.level} />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:col-span-3 lg:gap-5">
                <StatCard
                  label="Population at Risk"
                  value={incident.populationAtRisk}
                  icon={<Users className="h-4 w-4 text-text-tertiary" strokeWidth={1.75} />}
                  delayMs={120}
                />
                <StatCard
                  label="Buildings Affected"
                  value={incident.buildingsAffected}
                  icon={<Building2 className="h-4 w-4 text-text-tertiary" strokeWidth={1.75} />}
                  delayMs={160}
                />
                <StatCard
                  label="Blocked Roads"
                  value={incident.roadsBlocked}
                  icon={<MapPinX className="h-4 w-4 text-text-tertiary" strokeWidth={1.75} />}
                  delayMs={200}
                />
                <StatCard
                  label="Critical Locations"
                  value={incident.criticalLocations}
                  icon={<ShieldAlert className="h-4 w-4 text-text-tertiary" strokeWidth={1.75} />}
                  delayMs={240}
                />
              </div>
            </div>

            <MapPanel />
          </div>

          {/* Secondary column: weather + priorities */}
          <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
            <WeatherPanel />
            <PriorityPanel locations={incident.priorities} />
          </div>
        </main>
      </div>
    </AreaProvider>
  );
}

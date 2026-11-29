import type { ComponentType } from "react";
import {
  Activity,
  Eye,
  HeartHandshake,
  MousePointerClick,
  Percent,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { MetricDefinition, MetricId } from "@/lib/admin/dashboard";
import StatCard from "./StatCard";

const METRIC_ICONS: Record<MetricId, ComponentType<{ className?: string }>> = {
  clicks: MousePointerClick,
  impressions: Eye,
  ctr: Percent,
  position: TrendingUp,
  users: Users,
  sessions: Activity,
  engagement: HeartHandshake,
  conversions: Target,
};

interface MetricGridProps {
  metrics: readonly MetricDefinition[];
  columnsClassName?: string;
}

/**
 * KPI cards. No values are passed yet because no Google integration is
 * connected; every card therefore renders the "No data" placeholder.
 */
export default function MetricGrid({
  metrics,
  columnsClassName = "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
}: MetricGridProps) {
  return (
    <section aria-label="Key performance indicators" className={columnsClassName}>
      {metrics.map((metric) => (
        <StatCard
          key={metric.id}
          label={metric.label}
          value={null}
          format={metric.format}
          source={metric.source}
          icon={METRIC_ICONS[metric.id]}
          hint={metric.hint}
        />
      ))}
    </section>
  );
}

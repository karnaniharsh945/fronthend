/**
 * Statistics card for displaying key metrics
 * Large numbers with clear labels
 * Optional trend indicator
 */

import { cn } from "@/lib/utils"
import { SHGCard } from "@/components/ui/shg-card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  titleHindi: string
  value: string | number
  prefix?: string
  suffix?: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  variant?: "default" | "highlight" | "alert" | "success"
  className?: string
}

export function StatCard({
  title,
  titleHindi,
  value,
  prefix = "",
  suffix = "",
  trend,
  trendValue,
  variant = "default",
  className,
}: StatCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus

  return (
    <SHGCard variant={variant} className={cn("relative", className)}>
      <div className="space-y-2">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-xs text-muted-foreground/70">{titleHindi}</p>
        </div>

        <div className="flex items-baseline gap-1">
          {prefix && <span className="text-xl font-semibold text-foreground">{prefix}</span>}
          <span className="text-3xl font-bold text-foreground tabular-nums">
            {typeof value === "number" ? value.toLocaleString("en-IN") : value}
          </span>
          {suffix && <span className="text-lg font-medium text-muted-foreground">{suffix}</span>}
        </div>

        {trend && trendValue && (
          <div
            className={cn(
              "flex items-center gap-1 text-sm font-medium",
              trend === "up" && "text-success",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-muted-foreground",
            )}
          >
            <TrendIcon className="h-4 w-4" />
            <span>{trendValue}</span>
          </div>
        )}
      </div>
    </SHGCard>
  )
}

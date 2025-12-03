/**
 * Large quick action button for dashboard
 * Features icon, label, and Hindi text
 * Optimized for rural users with large touch targets
 */

import Link from "next/link"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface QuickActionButtonProps {
  href: string
  icon: LucideIcon
  label: string
  labelHindi: string
  color?: "primary" | "secondary" | "accent"
}

export function QuickActionButton({ href, icon: Icon, label, labelHindi, color = "primary" }: QuickActionButtonProps) {
  const colors = {
    primary: "bg-primary/10 text-primary hover:bg-primary/20 border-primary/20",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-secondary",
    accent: "bg-accent text-accent-foreground hover:bg-accent/80 border-accent",
  }

  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2",
        "transition-all duration-200 active:scale-95",
        "min-h-[100px] touch-target",
        colors[color],
      )}
    >
      <Icon className="h-8 w-8" strokeWidth={2} />
      <div className="text-center">
        <p className="font-semibold text-sm">{labelHindi}</p>
        <p className="text-xs opacity-80">{label}</p>
      </div>
    </Link>
  )
}

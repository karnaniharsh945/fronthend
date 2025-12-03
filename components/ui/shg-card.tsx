/**
 * Custom card component for SHG app
 * Features rounded corners, soft shadows, and high contrast
 * Designed for easy readability by rural users
 */

import * as React from "react"
import { cn } from "@/lib/utils"

interface SHGCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "highlight" | "alert" | "success"
}

const SHGCard = React.forwardRef<HTMLDivElement, SHGCardProps>(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-card border-border",
    highlight: "bg-primary/5 border-primary/20",
    alert: "bg-warning/10 border-warning/30",
    success: "bg-success/10 border-success/30",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border-2 p-5 shadow-sm transition-all duration-200",
        "hover:shadow-md active:scale-[0.99]",
        variants[variant],
        className,
      )}
      {...props}
    />
  )
})
SHGCard.displayName = "SHGCard"

const SHGCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-2 pb-4", className)} {...props} />
  ),
)
SHGCardHeader.displayName = "SHGCardHeader"

const SHGCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-xl font-semibold leading-tight tracking-tight text-foreground", className)}
      {...props}
    />
  ),
)
SHGCardTitle.displayName = "SHGCardTitle"

const SHGCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-base text-muted-foreground", className)} {...props} />
  ),
)
SHGCardDescription.displayName = "SHGCardDescription"

const SHGCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("", className)} {...props} />,
)
SHGCardContent.displayName = "SHGCardContent"

export { SHGCard, SHGCardHeader, SHGCardTitle, SHGCardDescription, SHGCardContent }

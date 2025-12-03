/**
 * Large, accessible button component for SHG app
 * Features large touch targets (min 48px height)
 * High contrast and clear visual feedback
 */

import * as React from "react"
import { cn } from "@/lib/utils"

interface SHGButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive"
  size?: "default" | "lg" | "xl" | "icon"
}

const SHGButton = React.forwardRef<HTMLButtonElement, SHGButtonProps>(
  ({ className, variant = "primary", size = "default", children, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/70",
      outline: "border-2 border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/20",
      ghost: "text-foreground hover:bg-accent active:bg-accent/80",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80",
    }

    const sizes = {
      default: "h-12 px-6 text-base",
      lg: "h-14 px-8 text-lg",
      xl: "h-16 px-10 text-xl",
      icon: "h-12 w-12",
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold",
          "transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary/30",
          "disabled:opacity-50 disabled:pointer-events-none",
          "touch-target",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  },
)
SHGButton.displayName = "SHGButton"

export { SHGButton }

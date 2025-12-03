/**
 * Bottom navigation bar for mobile-first design
 * Features large icons and Hindi labels
 * Fixed at bottom for easy thumb access
 */

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Package, Truck, TrendingUp, Wallet, LayoutGrid } from "lucide-react"

const navItems = [
  {
    href: "/",
    icon: LayoutGrid,
    label: "होम",
    labelEn: "Home",
  },
  {
    href: "/products",
    icon: Package,
    label: "उत्पाद",
    labelEn: "Products",
  },
  {
    href: "/suppliers",
    icon: Truck,
    label: "सप्लायर",
    labelEn: "Suppliers",
  },
  {
    href: "/sales",
    icon: TrendingUp,
    label: "बिक्री",
    labelEn: "Sales",
  },
  {
    href: "/upi",
    icon: Wallet,
    label: "UPI",
    labelEn: "UPI",
  },
]

export function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t-2 border-border safe-area-bottom">
      <div className="flex items-center justify-around h-20 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all duration-200",
                "min-w-[64px] touch-target",
                isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-accent",
              )}
            >
              <item.icon
                className={cn("h-6 w-6 transition-transform", isActive && "scale-110")}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={cn("text-xs font-medium", isActive && "font-semibold")}>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

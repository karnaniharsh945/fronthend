/**
 * Low stock alert component
 * Shows items that need restocking
 * High visibility warning design
 */

import { AlertTriangle } from "lucide-react"
import { SHGCard } from "@/components/ui/shg-card"
import { SHGButton } from "@/components/ui/shg-button"
import Link from "next/link"
import type { InventoryItem } from "@/lib/demo-data"

interface LowStockAlertProps {
  items: InventoryItem[]
}

export function LowStockAlert({ items }: LowStockAlertProps) {
  if (items.length === 0) return null

  return (
    <SHGCard variant="alert" className="border-warning">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-warning/20">
          <AlertTriangle className="h-6 w-6 text-warning-foreground" />
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <h3 className="font-semibold text-foreground">स्टॉक कम है!</h3>
            <p className="text-sm text-muted-foreground">Low Stock Alert</p>
          </div>

          <div className="space-y-2">
            {items.slice(0, 3).map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between py-2 border-b border-warning/20 last:border-0"
              >
                <div>
                  <p className="font-medium text-sm">{item.productNameHindi}</p>
                  <p className="text-xs text-muted-foreground">{item.productName}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-warning-foreground">{item.currentStock} बचे</p>
                  <p className="text-xs text-muted-foreground">Min: {item.minStock}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/inventory">
            <SHGButton variant="outline" size="default" className="w-full">
              सभी देखें • View All
            </SHGButton>
          </Link>
        </div>
      </div>
    </SHGCard>
  )
}

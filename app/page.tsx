/**
 * Home Dashboard Page
 * Shows key metrics, quick actions, and alerts
 * Main entry point for SHG members
 */

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { QuickActionButton } from "@/components/quick-action-button"
import { StatCard } from "@/components/stat-card"
import { LowStockAlert } from "@/components/low-stock-alert"
import { DEMO_TRANSACTIONS, getLowStockItems, WEEKLY_SALES_DATA } from "@/lib/demo-data"
import { Plus, ShoppingBag, QrCode, Truck, BarChart3 } from "lucide-react"

export default function HomePage() {
  // Calculate today's metrics
  const today = new Date()
  const todayStr = today.toISOString().split("T")[0]

  const todayTransactions = DEMO_TRANSACTIONS.filter(
    (t) => t.timestamp.startsWith("2024-11-30") && t.status === "success",
  )
  const todaySales = todayTransactions.reduce((sum, t) => sum + t.amount, 0)
  const todayOrders = todayTransactions.length

  // Get weekly totals
  const weeklyTotal = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.sales, 0)
  const weeklyOrders = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.orders, 0)

  // Get low stock items
  const lowStockItems = getLowStockItems()

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Welcome Section */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">नमस्ते! 🙏</h1>
          <p className="text-muted-foreground">आज आपका दिन शुभ हो • Have a great day!</p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            title="Today's Sales"
            titleHindi="आज की बिक्री"
            value={todaySales}
            prefix="₹"
            trend="up"
            trendValue="+12%"
            variant="highlight"
          />
          <StatCard
            title="UPI Collections"
            titleHindi="UPI संग्रह"
            value={todayOrders}
            suffix="orders"
            trend="up"
            trendValue="+3"
          />
          <StatCard title="Weekly Total" titleHindi="साप्ताहिक कुल" value={weeklyTotal} prefix="₹" />
          <StatCard title="Total Orders" titleHindi="कुल ऑर्डर" value={weeklyOrders} suffix="orders" />
        </div>

        {/* Low Stock Alert */}
        <LowStockAlert items={lowStockItems} />

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">त्वरित कार्य • Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <QuickActionButton
              href="/products/add"
              icon={Plus}
              label="Add Product"
              labelHindi="उत्पाद जोड़ें"
              color="primary"
            />
            <QuickActionButton
              href="/sales"
              icon={ShoppingBag}
              label="View Sales"
              labelHindi="बिक्री देखें"
              color="secondary"
            />
            <QuickActionButton
              href="/suppliers"
              icon={Truck}
              label="Raw Materials"
              labelHindi="कच्चा माल"
              color="accent"
            />
            <QuickActionButton href="/upi" icon={QrCode} label="QR Code" labelHindi="QR कोड" color="primary" />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">हाल की गतिविधि • Recent Activity</h2>
          </div>

          <div className="space-y-3">
            {DEMO_TRANSACTIONS.slice(0, 4).map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-card rounded-xl border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{transaction.productName}</p>
                    <p className="text-xs text-muted-foreground">{transaction.payerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-success">+₹{transaction.amount}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(transaction.timestamp).toLocaleTimeString("hi-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}

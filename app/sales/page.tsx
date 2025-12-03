/**
 * Sales & Inventory Page
 * Sales graphs, per-product stats, inventory levels
 * Auto-updates when sales happen
 */

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { SHGCard } from "@/components/ui/shg-card"
import { SHGButton } from "@/components/ui/shg-button"
import { StatCard } from "@/components/stat-card"
import { DEMO_PRODUCTS, DEMO_INVENTORY, WEEKLY_SALES_DATA, MONTHLY_COLLECTION_DATA } from "@/lib/demo-data"
import { TrendingUp, Package, Calendar, Download, AlertTriangle } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, Tooltip } from "recharts"

export default function SalesPage() {
  const [timeRange, setTimeRange] = useState<"week" | "month">("week")

  // Calculate totals
  const weeklyTotal = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.sales, 0)
  const weeklyOrders = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.orders, 0)
  const monthlyTotal = MONTHLY_COLLECTION_DATA.reduce((sum, d) => sum + d.amount, 0)

  // Get low stock items
  const lowStockItems = DEMO_INVENTORY.filter((item) => item.currentStock <= item.minStock)

  // Top selling products
  const topProducts = [...DEMO_PRODUCTS].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5)

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">बिक्री और इन्वेंटरी</h1>
            <p className="text-sm text-muted-foreground">Sales & Inventory</p>
          </div>
          <SHGButton variant="outline" size="default">
            <Download className="h-4 w-4" />
            रिपोर्ट
          </SHGButton>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            title="Weekly Sales"
            titleHindi="साप्ताहिक बिक्री"
            value={weeklyTotal}
            prefix="₹"
            trend="up"
            trendValue="+15%"
            variant="highlight"
          />
          <StatCard title="Total Orders" titleHindi="कुल ऑर्डर" value={weeklyOrders} trend="up" trendValue="+8" />
        </div>

        {/* Time Range Toggle */}
        <div className="flex gap-2 bg-secondary p-1 rounded-xl">
          <button
            onClick={() => setTimeRange("week")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              timeRange === "week" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
            }`}
          >
            <Calendar className="h-4 w-4 inline-block mr-2" />
            सप्ताह
          </button>
          <button
            onClick={() => setTimeRange("month")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              timeRange === "month" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
            }`}
          >
            <Calendar className="h-4 w-4 inline-block mr-2" />
            महीना
          </button>
        </div>

        {/* Sales Chart */}
        <SHGCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-foreground">बिक्री ग्राफ</h2>
              <p className="text-sm text-muted-foreground">Sales Graph</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">बिक्री (₹)</span>
            </div>
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              {timeRange === "week" ? (
                <BarChart data={WEEKLY_SALES_DATA}>
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, "बिक्री"]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={MONTHLY_COLLECTION_DATA}>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, "संग्रह"]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </SHGCard>

        {/* Top Products */}
        <SHGCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-foreground">सबसे ज्यादा बिकने वाले</h2>
              <p className="text-sm text-muted-foreground">Top Selling Products</p>
            </div>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>

          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{product.nameHindi}</p>
                  <p className="text-xs text-muted-foreground">{product.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">₹{product.price}</p>
                  <p className="text-xs text-muted-foreground">{product.soldCount} बिके</p>
                </div>
              </div>
            ))}
          </div>
        </SHGCard>

        {/* Inventory Status */}
        <SHGCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-foreground">इन्वेंटरी स्थिति</h2>
              <p className="text-sm text-muted-foreground">Inventory Status</p>
            </div>
            <Package className="h-5 w-5 text-primary" />
          </div>

          <div className="space-y-3">
            {DEMO_INVENTORY.map((item) => {
              const stockPercentage = (item.currentStock / (item.minStock * 3)) * 100
              const isLow = item.currentStock <= item.minStock

              return (
                <div key={item.productId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-foreground">{item.productNameHindi}</span>
                      {isLow && <AlertTriangle className="h-4 w-4 text-warning" />}
                    </div>
                    <span className={`text-sm font-semibold ${isLow ? "text-warning" : "text-success"}`}>
                      {item.currentStock} बचे
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isLow ? "bg-warning" : "bg-success"}`}
                      style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </SHGCard>
      </main>

      <BottomNavigation />
    </div>
  )
}

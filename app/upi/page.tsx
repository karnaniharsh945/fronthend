/**
 * UPI Collections Page
 * Shows all UPI transactions from Paytm API
 * Today/Week/Month totals with graphs
 */

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { SHGCard } from "@/components/ui/shg-card"
import { SHGButton } from "@/components/ui/shg-button"
import { StatCard } from "@/components/stat-card"
import { DEMO_TRANSACTIONS, WEEKLY_SALES_DATA, MONTHLY_COLLECTION_DATA } from "@/lib/demo-data"
import { Wallet, Download, CheckCircle, Clock, XCircle, RefreshCw, IndianRupee } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

export default function UPIPage() {
  const [timeRange, setTimeRange] = useState<"today" | "week" | "month">("today")
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Calculate totals based on time range
  const todayTransactions = DEMO_TRANSACTIONS.filter((t) => t.timestamp.startsWith("2024-11-30"))
  const todayTotal = todayTransactions.reduce((sum, t) => (t.status === "success" ? sum + t.amount : sum), 0)

  const weeklyTotal = WEEKLY_SALES_DATA.reduce((sum, d) => sum + d.sales, 0)
  const monthlyTotal = MONTHLY_COLLECTION_DATA.reduce((sum, d) => sum + d.amount, 0)

  const displayTotal = timeRange === "today" ? todayTotal : timeRange === "week" ? weeklyTotal : monthlyTotal

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call to fetch new transactions
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsRefreshing(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-success" />
      case "pending":
        return <Clock className="h-5 w-5 text-warning" />
      case "failed":
        return <XCircle className="h-5 w-5 text-destructive" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">UPI संग्रह</h1>
            <p className="text-sm text-muted-foreground">UPI Collections</p>
          </div>
          <div className="flex gap-2">
            <SHGButton variant="outline" size="icon" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </SHGButton>
            <SHGButton variant="outline" size="default">
              <Download className="h-4 w-4" />
              रिपोर्ट
            </SHGButton>
          </div>
        </div>

        {/* Main Total Card */}
        <SHGCard variant="highlight" className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <Wallet className="h-8 w-8 text-primary" />
          </div>
          <p className="text-muted-foreground mb-1">
            {timeRange === "today" ? "आज का" : timeRange === "week" ? "इस सप्ताह का" : "इस महीने का"} संग्रह
          </p>
          <p className="text-4xl font-bold text-foreground">₹{displayTotal.toLocaleString("en-IN")}</p>
          <p className="text-sm text-success mt-2">
            <CheckCircle className="h-4 w-4 inline-block mr-1" />
            Paytm से स्वचालित अपडेट
          </p>
        </SHGCard>

        {/* Time Range Tabs */}
        <div className="flex gap-2 bg-secondary p-1 rounded-xl">
          {[
            { key: "today", label: "आज", labelEn: "Today" },
            { key: "week", label: "सप्ताह", labelEn: "Week" },
            { key: "month", label: "महीना", labelEn: "Month" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setTimeRange(tab.key as typeof timeRange)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                timeRange === tab.key ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Collection Stats */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard title="Transactions" titleHindi="लेनदेन" value={todayTransactions.length} variant="default" />
          <StatCard
            title="Success"
            titleHindi="सफल"
            value={todayTransactions.filter((t) => t.status === "success").length}
            variant="success"
          />
          <StatCard
            title="Avg Amount"
            titleHindi="औसत राशि"
            value={Math.round(todayTotal / todayTransactions.length) || 0}
            prefix="₹"
            variant="default"
          />
        </div>

        {/* Collection Graph */}
        <SHGCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-foreground">संग्रह ट्रेंड</h2>
              <p className="text-sm text-muted-foreground">Collection Trend</p>
            </div>
            <IndianRupee className="h-5 w-5 text-primary" />
          </div>

          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_SALES_DATA}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis hide />
                <Tooltip
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "संग्रह"]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SHGCard>

        {/* Transaction List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">हाल के लेनदेन</h2>
            <p className="text-sm text-muted-foreground">Recent Transactions</p>
          </div>

          <div className="space-y-3">
            {DEMO_TRANSACTIONS.map((transaction) => (
              <SHGCard key={transaction.id} className="p-4">
                <div className="flex items-center gap-3">
                  {getStatusIcon(transaction.status)}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground truncate">{transaction.payerName}</p>
                      <p
                        className={`font-bold ${
                          transaction.status === "success" ? "text-success" : "text-muted-foreground"
                        }`}
                      >
                        +₹{transaction.amount}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-muted-foreground truncate">{transaction.productName}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(transaction.timestamp).toLocaleString("hi-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                          day: "2-digit",
                          month: "short",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </SHGCard>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}

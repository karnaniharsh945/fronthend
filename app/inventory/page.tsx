/**
 * Inventory Management Page
 * Shows current stock levels with alerts
 * Ability to update stock manually
 */

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { SHGCard } from "@/components/ui/shg-card"
import { SHGButton } from "@/components/ui/shg-button"
import { DEMO_INVENTORY, DEMO_PRODUCTS } from "@/lib/demo-data"
import { Package, AlertTriangle, Search, RefreshCw } from "lucide-react"

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showLowStockOnly, setShowLowStockOnly] = useState(false)
  const [inventory, setInventory] = useState(DEMO_INVENTORY)

  // Filter inventory
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = 
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.productNameHindi.includes(searchQuery)
    const matchesFilter = !showLowStockOnly || item.currentStock <= item.minStock
    return matchesSearch && matchesFilter
  })

  // Get product image
  const getProductImage = (productId: string) => {
    const product = DEMO_PRODUCTS.find(p => p.id === productId)
    return product?.image || '/diverse-products-still-life.png'
  }

  // Update stock
  const updateStock = (productId: string, change: number) => {
    setInventory(prev => prev.map(item => {
      if (item.productId === productId) {
        const newStock = Math.max(0, item.currentStock + change)
        return { ...item, currentStock: newStock }
      }
      return item
    }))
  }

  // Count low stock items
  const lowStockCount = inventory.filter(item => item.currentStock <= item.minStock).length

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">इन्वेंटरी</h1>
            <p className="text-sm text-muted-foreground">Inventory Management</p>
          </div>
          <SHGButton variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </SHGButton>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <SHGCard className="text-center py-4">
            <Package className="h-8 w-8 mx-auto text-primary mb-2" />
            <p className="text-2xl font-bold text-foreground">{inventory.length}</p>
            <p className="text-sm text-muted-foreground">कुल उत्पाद</p>
          </SHGCard>
          <SHGCard variant={lowStockCount > 0 ? 'alert' : 'success'} className="text-center py-4">
            <AlertTriangle className={`h-8 w-8 mx-auto mb-2 ${
              lowStockCount > 0 ? 'text-warning' : 'text-success'
            }`} />
            <p className="text-2xl font-bold text-foreground">{lowStockCount}</p>
            <p className="text-sm text-muted-foreground">कम स्टॉक</p>
          </SHGCard>
        </div>

        {/* Search and Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="उत्पाद खोजें..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-\

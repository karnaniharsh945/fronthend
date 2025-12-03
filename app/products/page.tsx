/**
 * Product Catalog Page
 * Grid/list view of all SHG products
 * Filter and search functionality
 */

"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { SHGButton } from "@/components/ui/shg-button"
import { SHGCard } from "@/components/ui/shg-card"
import { QRCodeModal } from "@/components/qr-code-modal"
import { DEMO_PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/demo-data"
import { Plus, Search, Grid, List, QrCode } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [qrModal, setQrModal] = useState<{
    isOpen: boolean
    product: (typeof DEMO_PRODUCTS)[0] | null
  }>({ isOpen: false, product: null })

  // Filter products
  const filteredProducts = DEMO_PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.nameHindi.includes(searchQuery)
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">उत्पाद</h1>
            <p className="text-sm text-muted-foreground">Products Catalog</p>
          </div>
          <Link href="/products/add">
            <SHGButton variant="primary" size="lg">
              <Plus className="h-5 w-5" />
              जोड़ें
            </SHGButton>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="खोजें • Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                !selectedCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              सभी • All
            </button>
            {PRODUCT_CATEGORIES.slice(0, 5).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {category.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{filteredProducts.length} उत्पाद मिले • products found</p>
            <div className="flex gap-1 bg-secondary rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "grid" ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "list" ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className={viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" : "space-y-4"}>
          {filteredProducts.map((product) => (
            <SHGCard key={product.id} className={viewMode === "list" ? "flex gap-4" : ""}>
              {/* Product Image */}
              <div
                className={`relative overflow-hidden rounded-xl bg-secondary ${
                  viewMode === "grid" ? "aspect-square mb-3" : "w-24 h-24 flex-shrink-0"
                }`}
              >
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.nameHindi}
                  fill
                  className="object-cover"
                />
                {product.stock <= 5 && (
                  <span className="absolute top-2 left-2 px-2 py-1 bg-warning text-warning-foreground text-xs font-medium rounded-full">
                    {product.stock} बचे
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className={viewMode === "list" ? "flex-1 py-1" : ""}>
                <h3 className="font-semibold text-foreground line-clamp-1">{product.nameHindi}</h3>
                <p className="text-xs text-muted-foreground line-clamp-1">{product.name}</p>

                <div className="flex items-center justify-between mt-2">
                  <p className="text-lg font-bold text-primary">₹{product.price.toLocaleString("en-IN")}</p>
                  <p className="text-xs text-muted-foreground">{product.soldCount} बिके</p>
                </div>

                {/* Buy Button */}
                <SHGButton
                  variant="primary"
                  size="default"
                  className="w-full mt-3"
                  onClick={() => setQrModal({ isOpen: true, product })}
                >
                  <QrCode className="h-4 w-4" />
                  खरीदें • Buy
                </SHGButton>
              </div>
            </SHGCard>
          ))}
        </div>
      </main>

      {/* QR Code Modal */}
      {qrModal.product && (
        <QRCodeModal
          isOpen={qrModal.isOpen}
          onClose={() => setQrModal({ isOpen: false, product: null })}
          productName={qrModal.product.name}
          productNameHindi={qrModal.product.nameHindi}
          price={qrModal.product.price}
          upiId="shgsahayak@paytm"
        />
      )}

      <BottomNavigation />
    </div>
  )
}

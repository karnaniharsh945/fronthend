/**
 * Suppliers Page
 * List of raw material suppliers with filters
 * Option to add new suppliers
 */

"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { SHGButton } from "@/components/ui/shg-button"
import { SHGCard } from "@/components/ui/shg-card"
import { DEMO_SUPPLIERS, INDIAN_STATES } from "@/lib/demo-data"
import { Plus, Search, Phone, MapPin, Star, CheckCircle, Truck } from "lucide-react"

export default function SuppliersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  // Filter suppliers
  const filteredSuppliers = DEMO_SUPPLIERS.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.nameHindi.includes(searchQuery) ||
      supplier.materialType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesState = !selectedState || supplier.state === selectedState
    return matchesSearch && matchesState
  })

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">सप्लायर</h1>
            <p className="text-sm text-muted-foreground">Raw Material Suppliers</p>
          </div>
          <SHGButton variant="primary" size="lg" onClick={() => setShowAddForm(true)}>
            <Plus className="h-5 w-5" />
            जोड़ें
          </SHGButton>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="सप्लायर या माल खोजें..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* State Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            <button
              onClick={() => setSelectedState(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                !selectedState ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              सभी राज्य
            </button>
            {INDIAN_STATES.slice(0, 5).map((state) => (
              <button
                key={state}
                onClick={() => setSelectedState(state)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedState === state
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground">{filteredSuppliers.length} सप्लायर मिले</p>

        {/* Suppliers List */}
        <div className="space-y-4">
          {filteredSuppliers.map((supplier) => (
            <SHGCard key={supplier.id}>
              <div className="flex items-start gap-4">
                {/* Supplier Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Truck className="h-7 w-7 text-primary" />
                </div>

                {/* Supplier Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{supplier.nameHindi}</h3>
                        {supplier.isVerified && <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{supplier.name}</p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-secondary rounded-lg">
                      <Star className="h-4 w-4 text-warning fill-warning" />
                      <span className="text-sm font-medium">{supplier.rating}</span>
                    </div>
                  </div>

                  {/* Material Type */}
                  <div className="mt-2 inline-flex px-3 py-1 bg-accent rounded-full">
                    <span className="text-sm font-medium text-accent-foreground">{supplier.materialTypeHindi}</span>
                  </div>

                  {/* Price and Location */}
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-primary font-semibold">
                      <span>
                        ₹{supplier.pricePerUnit}/{supplier.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {supplier.village}, {supplier.district}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex gap-2">
                    <a href={`tel:${supplier.phone}`}>
                      <SHGButton variant="primary" size="default">
                        <Phone className="h-4 w-4" />
                        कॉल करें
                      </SHGButton>
                    </a>
                    <SHGButton variant="outline" size="default">
                      ऑर्डर दें
                    </SHGButton>
                  </div>
                </div>
              </div>
            </SHGCard>
          ))}
        </div>
      </main>

      {/* Add Supplier Modal */}
      {showAddForm && <AddSupplierModal onClose={() => setShowAddForm(false)} />}

      <BottomNavigation />
    </div>
  )
}

// Add Supplier Modal Component
function AddSupplierModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    nameHindi: "",
    phone: "",
    materialType: "",
    pricePerUnit: "",
    unit: "किलो",
    village: "",
    district: "",
    state: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/50 backdrop-blur-sm">
      <div className="bg-card rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">नया सप्लायर</h2>
              <p className="text-sm text-muted-foreground">Add New Supplier</p>
            </div>
            <SHGButton variant="ghost" size="icon" onClick={onClose}>
              <span className="text-2xl">&times;</span>
            </SHGButton>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Name Hindi */}
          <div>
            <label className="text-sm font-medium text-foreground">सप्लायर का नाम (हिंदी) *</label>
            <input
              type="text"
              required
              value={formData.nameHindi}
              onChange={(e) => setFormData((prev) => ({ ...prev, nameHindi: e.target.value }))}
              placeholder="जैसे: रमेश कपड़ा दुकान"
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-medium text-foreground">मोबाइल नंबर *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="9876543210"
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* Material Type */}
          <div>
            <label className="text-sm font-medium text-foreground">कच्चे माल का प्रकार *</label>
            <input
              type="text"
              required
              value={formData.materialType}
              onChange={(e) => setFormData((prev) => ({ ...prev, materialType: e.target.value }))}
              placeholder="जैसे: सूती कपड़ा, बांस, मसाले"
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-foreground">कीमत (₹) *</label>
              <input
                type="number"
                required
                value={formData.pricePerUnit}
                onChange={(e) => setFormData((prev) => ({ ...prev, pricePerUnit: e.target.value }))}
                placeholder="150"
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">इकाई</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
              >
                <option value="किलो">किलो</option>
                <option value="मीटर">मीटर</option>
                <option value="पीस">पीस</option>
                <option value="लीटर">लीटर</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="text-sm font-medium text-foreground">गांव/शहर *</label>
            <input
              type="text"
              required
              value={formData.village}
              onChange={(e) => setFormData((prev) => ({ ...prev, village: e.target.value }))}
              placeholder="गांव या शहर का नाम"
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">जिला *</label>
            <input
              type="text"
              required
              value={formData.district}
              onChange={(e) => setFormData((prev) => ({ ...prev, district: e.target.value }))}
              placeholder="जिले का नाम"
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">राज्य *</label>
            <select
              required
              value={formData.state}
              onChange={(e) => setFormData((prev) => ({ ...prev, state: e.target.value }))}
              className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">राज्य चुनें</option>
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <SHGButton type="submit" variant="primary" size="xl" className="w-full">
              सप्लायर जोड़ें • Add Supplier
            </SHGButton>
          </div>
        </form>
      </div>
    </div>
  )
}

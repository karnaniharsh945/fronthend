/**
 * Add Product Page
 * Form to add new products with image upload
 * Auto-generates QR code for UPI payment
 */

"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { SHGButton } from "@/components/ui/shg-button"
import { SHGCard } from "@/components/ui/shg-card"
import { PRODUCT_CATEGORIES, DEMO_MEMBERS } from "@/lib/demo-data"
import { X, Check, QrCode, ArrowLeft, ImagePlus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AddProductPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    nameHindi: "",
    price: "",
    description: "",
    descriptionHindi: "",
    category: "",
    makerStory: "",
    makerStoryHindi: "",
    makerId: "",
    image: "",
  })

  const handleImageUpload = () => {
    // Simulate image upload
    setFormData((prev) => ({
      ...prev,
      image: "/handmade-indian-product.jpg",
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setShowSuccess(true)

    // Redirect after success
    setTimeout(() => {
      router.push("/products")
    }, 2000)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <SHGCard className="text-center p-8 max-w-sm w-full">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
            <Check className="h-8 w-8 text-success" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">उत्पाद जोड़ा गया!</h2>
          <p className="text-muted-foreground mb-4">Product added successfully!</p>
          <div className="p-4 bg-secondary rounded-xl">
            <QrCode className="h-24 w-24 mx-auto text-primary" />
            <p className="text-sm text-muted-foreground mt-2">QR कोड बना दिया गया है</p>
          </div>
        </SHGCard>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Back Button & Title */}
        <div className="flex items-center gap-4">
          <Link href="/products">
            <SHGButton variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </SHGButton>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">नया उत्पाद</h1>
            <p className="text-sm text-muted-foreground">Add New Product</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <SHGCard>
            <label className="block">
              <span className="text-sm font-medium text-foreground">उत्पाद की फोटो • Product Image</span>
              <div
                onClick={handleImageUpload}
                className="mt-2 border-2 border-dashed border-input rounded-2xl p-8 text-center cursor-pointer hover:border-primary transition-colors"
              >
                {formData.image ? (
                  <div className="relative w-32 h-32 mx-auto">
                    <Image
                      src={formData.image || "/placeholder.svg"}
                      alt="Product"
                      fill
                      className="object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setFormData((prev) => ({ ...prev, image: "" }))
                      }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ImagePlus className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground">फोटो अपलोड करें या कैमरा से लें</p>
                    <p className="text-xs text-muted-foreground mt-1">Tap to upload or take photo</p>
                  </>
                )}
              </div>
            </label>
          </SHGCard>

          {/* Product Details */}
          <SHGCard className="space-y-4">
            <h2 className="font-semibold text-foreground">उत्पाद विवरण • Product Details</h2>

            {/* Name Hindi */}
            <div>
              <label className="text-sm font-medium text-foreground">उत्पाद का नाम (हिंदी) *</label>
              <input
                type="text"
                required
                value={formData.nameHindi}
                onChange={(e) => setFormData((prev) => ({ ...prev, nameHindi: e.target.value }))}
                placeholder="जैसे: हाथ से बुनी साड़ी"
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {/* Name English */}
            <div>
              <label className="text-sm font-medium text-foreground">Product Name (English)</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Handwoven Saree"
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {/* Price */}
            <div>
              <label className="text-sm font-medium text-foreground">कीमत (₹) • Price *</label>
              <div className="relative mt-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground font-semibold">₹</span>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  placeholder="0"
                  className="w-full h-12 pl-8 pr-4 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none text-lg font-semibold"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-medium text-foreground">श्रेणी • Category *</label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none appearance-none"
              >
                <option value="">श्रेणी चुनें • Select Category</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Description Hindi */}
            <div>
              <label className="text-sm font-medium text-foreground">विवरण (हिंदी) • Description</label>
              <textarea
                value={formData.descriptionHindi}
                onChange={(e) => setFormData((prev) => ({ ...prev, descriptionHindi: e.target.value }))}
                placeholder="उत्पाद के बारे में बताएं..."
                rows={3}
                className="w-full mt-1 px-4 py-3 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </SHGCard>

          {/* Maker Story */}
          <SHGCard className="space-y-4">
            <h2 className="font-semibold text-foreground">बनाने वाली की कहानी • Maker's Story</h2>

            {/* Select Maker */}
            <div>
              <label className="text-sm font-medium text-foreground">सदस्य चुनें • Select Member *</label>
              <select
                required
                value={formData.makerId}
                onChange={(e) => setFormData((prev) => ({ ...prev, makerId: e.target.value }))}
                className="w-full h-12 mt-1 px-4 rounded-xl border-2 border-input bg-background text-foreground focus:border-primary focus:outline-none appearance-none"
              >
                <option value="">सदस्य चुनें • Select Member</option>
                {DEMO_MEMBERS.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.nameHindi} - {member.shgNameHindi}
                  </option>
                ))}
              </select>
            </div>

            {/* Story */}
            <div>
              <label className="text-sm font-medium text-foreground">कहानी • Story</label>
              <textarea
                value={formData.makerStoryHindi}
                onChange={(e) => setFormData((prev) => ({ ...prev, makerStoryHindi: e.target.value }))}
                placeholder="यह उत्पाद कैसे बनाया गया, क्या खास है..."
                rows={3}
                className="w-full mt-1 px-4 py-3 rounded-xl border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </SHGCard>

          {/* Submit Button */}
          <SHGButton type="submit" variant="primary" size="xl" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                सेव हो रहा है...
              </>
            ) : (
              <>
                <Check className="h-5 w-5" />
                उत्पाद सेव करें • Save Product
              </>
            )}
          </SHGButton>
        </form>
      </main>

      <BottomNavigation />
    </div>
  )
}

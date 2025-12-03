/**
 * QR Code modal for UPI payments
 * Large QR code display with payment details
 * Easy sharing options
 */

"use client"

import { useState } from "react"
import { X, Copy, Share2, Check, Smartphone } from "lucide-react"
import { SHGButton } from "@/components/ui/shg-button"

interface QRCodeModalProps {
  isOpen: boolean
  onClose: () => void
  productName: string
  productNameHindi: string
  price: number
  upiId: string
}

export function QRCodeModal({ isOpen, onClose, productName, productNameHindi, price, upiId }: QRCodeModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  // Generate UPI payment URL
  const upiUrl = `upi://pay?pa=${upiId}&pn=SHG%20Sahayak&am=${price}&cu=INR&tn=${encodeURIComponent(productName)}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(upiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: productNameHindi,
        text: `${productNameHindi} - ₹${price}\nUPI: ${upiId}`,
        url: upiUrl,
      })
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="bg-card rounded-3xl w-full max-w-sm p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground">भुगतान करें</h2>
            <p className="text-sm text-muted-foreground">Scan to Pay</p>
          </div>
          <SHGButton variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </SHGButton>
        </div>

        {/* Product Info */}
        <div className="text-center p-4 bg-secondary rounded-2xl">
          <p className="font-semibold text-foreground">{productNameHindi}</p>
          <p className="text-sm text-muted-foreground">{productName}</p>
          <p className="text-3xl font-bold text-primary mt-2">₹{price.toLocaleString("en-IN")}</p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center p-6 bg-white rounded-2xl">
          <img
            src={`/placeholder.svg?height=200&width=200&query=UPI QR code payment India green`}
            alt="UPI QR Code"
            className="w-48 h-48"
          />
        </div>

        {/* UPI ID */}
        <div className="flex items-center gap-2 p-4 bg-secondary rounded-xl">
          <Smartphone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">UPI ID</p>
            <p className="font-mono font-medium truncate">{upiId}</p>
          </div>
          <SHGButton variant="ghost" size="icon" onClick={handleCopy} className="flex-shrink-0">
            {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
          </SHGButton>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <SHGButton variant="outline" className="flex-1" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
            शेयर करें
          </SHGButton>
          <SHGButton variant="primary" className="flex-1" onClick={onClose}>
            बंद करें
          </SHGButton>
        </div>
      </div>
    </div>
  )
}

import type React from "react"
import type { Metadata, Viewport } from "next"
import { Mukta } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Mukta font - excellent Hindi/Devanagari support
const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "SHG सहायक | Self Help Group Management",
  description: "स्वयं सहायता समूह प्रबंधन प्रणाली - Manage your SHG products, sales, inventory and suppliers easily",
  generator: "v0.app",
  keywords: ["SHG", "Self Help Group", "Rural Women", "India", "Handicrafts", "UPI"],
  authors: [{ name: "SHG सहायक" }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#1FA774",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi">
      <body className={`${mukta.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

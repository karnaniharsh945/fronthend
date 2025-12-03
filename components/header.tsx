/**
 * App header with SHG branding
 * Shows user profile and notifications
 */

"use client"

import Link from "next/link"
import { Bell, User, Menu } from "lucide-react"
import { SHGButton } from "@/components/ui/shg-button"

interface HeaderProps {
  showMenu?: boolean
  onMenuClick?: () => void
}

export function Header({ showMenu = false, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-card border-b-2 border-border">
      <div className="flex items-center justify-between h-16 px-4 max-w-7xl mx-auto">
        {/* Logo and Title */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-primary-foreground"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-foreground leading-tight">SHG सहायक</span>
            <span className="text-xs text-muted-foreground">Self Help Group</span>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <SHGButton variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            <span className="sr-only">Notifications</span>
          </SHGButton>

          {/* Profile */}
          <Link href="/auth">
            <SHGButton variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Profile</span>
            </SHGButton>
          </Link>

          {/* Menu (Desktop) */}
          {showMenu && (
            <SHGButton variant="ghost" size="icon" onClick={onMenuClick} className="hidden md:flex">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </SHGButton>
          )}
        </div>
      </div>
    </header>
  )
}

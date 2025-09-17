"use client"

import type { BrandSettings, ViewType, Notification } from "@/app/page"

interface HeaderProps {
  brandSettings: BrandSettings
  notifications: Notification[]
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  onMobileSidebarToggle?: () => void
}

export function Header({
  brandSettings,
  notifications,
  currentView,
  onViewChange,
  onMobileSidebarToggle,
}: HeaderProps) {
  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })

  const unreadNotifications = notifications.filter((n) => !n.read).length

  return (
    <header className="h-12 sm:h-14 lg:h-16 border-b border-border bg-card px-2 sm:px-4 lg:px-6 flex items-center justify-between">
      <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 min-w-0">
        <h1 className="text-sm sm:text-base lg:text-lg xl:text-xl font-semibold text-foreground truncate">
          {brandSettings.restaurantName}
        </h1>
        <span className="text-xs hidden sm:flex items-center gap-1 px-2 py-1 bg-secondary text-secondary-foreground rounded-md">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12,6 12,12 16,14" />
          </svg>
          {currentTime}
        </span>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <button
          className={cn(
            "relative h-9 w-9 sm:h-10 sm:w-10 p-0 touch-manipulation rounded-md transition-colors",
            currentView === "notifications"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-accent text-muted-foreground hover:text-foreground",
          )}
          onClick={() => onViewChange("notifications")}
        >
          <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-5 5v-5zM11 19H7a2 2 0 01-2-2V7a2 2 0 012-2h4m0 14v-5a2 2 0 012-2h5m-7 7H7"
            />
          </svg>
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 p-0 flex items-center justify-center text-xs bg-red-600 text-white rounded-full">
              {unreadNotifications}
            </span>
          )}
        </button>

        <button
          className={cn(
            "h-9 w-9 sm:h-10 sm:w-10 p-0 touch-manipulation rounded-md transition-colors",
            currentView === "settings"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-accent text-muted-foreground hover:text-foreground",
          )}
          onClick={() => onViewChange("settings")}
        >
          <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

        <button
          className={cn(
            "h-9 w-9 sm:h-10 sm:w-10 p-0 touch-manipulation rounded-md transition-colors",
            currentView === "user"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-accent text-muted-foreground hover:text-foreground",
          )}
          onClick={() => onViewChange("user")}
        >
          <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </button>

        <div
          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-medium"
          style={{ backgroundColor: brandSettings.primaryColor }}
        >
          JD
        </div>
      </div>
    </header>
  )
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ")
}

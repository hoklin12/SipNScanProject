"use client"

import { cn } from "@/lib/utils"
import type { ViewType, Notification } from "@/app/page"

interface MobileBottomNavProps {
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  notifications: Notification[]
}

export function MobileBottomNav({ currentView, onViewChange, notifications }: MobileBottomNavProps) {
  const mainNavItems = [
    {
      id: "orders" as const,
      label: "Orders",
      badge: notifications.filter((n) => n.type === "order" && !n.read).length,
    },
    { id: "menu" as const, label: "Menu" },
    { id: "reports" as const, label: "Reports" },
    { id: "settings" as const, label: "Settings" },
  ]

  const getIcon = (id: string) => {
    switch (id) {
      case "orders":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        )
      case "menu":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )
      case "reports":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        )
      case "settings":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="sm:hidden">
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
        <div className="flex items-center justify-around px-2 py-2 pb-safe">
          {mainNavItems.map((item) => {
            const isActive = currentView === item.id

            return (
              <button
                key={item.id}
                className={cn(
                  "flex flex-col items-center gap-1 h-14 px-3 min-w-0 flex-1 touch-manipulation rounded-md transition-colors",
                  isActive
                    ? "text-foreground bg-primary/10 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
                onClick={() => onViewChange(item.id)}
              >
                <div className="relative">
                  {getIcon(item.id)}
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-2 -right-2 h-4 w-4 p-0 text-xs flex items-center justify-center bg-red-600 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium truncate">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

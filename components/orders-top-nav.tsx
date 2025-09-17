"use client"

import { cn } from "@/lib/utils"
import type { OrderStatus } from "@/app/page"

interface OrdersTopNavProps {
  activeTab: OrderStatus | "all"
  onTabChange: (tab: OrderStatus | "all") => void
}

export function OrdersTopNav({ activeTab, onTabChange }: OrdersTopNavProps) {
  const orderTabs = [
    { id: "all" as const, label: "All", count: 12 },
    { id: "new" as const, label: "New", count: 3 },
    { id: "in-progress" as const, label: "Progress", count: 5 },
    { id: "ready" as const, label: "Ready", count: 2 },
    { id: "completed" as const, label: "Done", count: 2 },
  ]

  return (
    <div className="sm:hidden bg-background border-b border-border">
      <div className="flex items-center justify-around px-2 py-2">
        {orderTabs.map((tab) => {
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              className={cn(
                "flex flex-col items-center gap-1 h-12 px-2 min-w-0 flex-1 touch-manipulation rounded-md transition-colors",
                isActive
                  ? "text-foreground bg-primary/10 font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
              )}
              onClick={() => onTabChange(tab.id)}
            >
              <div className="relative">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                {tab.count > 0 && (
                  <span
                    className={cn(
                      "absolute -top-2 -right-2 h-4 w-4 p-0 text-xs flex items-center justify-center rounded-full",
                      isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium truncate">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

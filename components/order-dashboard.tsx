"use client"

import { cn } from "@/lib/utils"
import { useState } from "react"
import type { Order } from "@/app/page"

interface OrderDashboardProps {
  orders: Order[]
  onOrderSelect: (order: Order) => void
  selectedOrderId?: string
}

export function OrderDashboard({ orders, onOrderSelect, selectedOrderId }: OrderDashboardProps) {
  const [displayMode, setDisplayMode] = useState<"stack" | "grid">("stack")

  const getStatusBadge = (status: string) => {
    const statusText = status.replace("-", " ")

    switch (status) {
      case "new":
        return (
          <span
            className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#dc2626", color: "#ffffff" }}
          >
            {statusText}
          </span>
        )
      case "in-progress":
        return (
          <span
            className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#ea580c", color: "#ffffff" }}
          >
            {statusText}
          </span>
        )
      case "ready":
        return (
          <span
            className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
          >
            {statusText}
          </span>
        )
      case "completed":
        return (
          <span
            className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#6b7280", color: "#ffffff" }}
          >
            {statusText}
          </span>
        )
      default:
        return (
          <span
            className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#6b7280", color: "#ffffff" }}
          >
            {statusText}
          </span>
        )
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "dine-in":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        )
      case "takeout":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12,6 12,12 16,14" />
          </svg>
        )
      case "delivery":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        )
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        )
    }
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes === 1) return "1 min ago"
    return `${minutes} min ago`
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-foreground">Orders</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm px-2 py-1 bg-secondary text-secondary-foreground rounded-md border">
            {orders.length} orders
          </span>
          <div className="flex items-center border rounded-lg p-1">
            <button
              className={cn(
                "h-8 w-8 p-0 rounded-md transition-colors",
                displayMode === "stack"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setDisplayMode("stack")}
            >
              <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
            <button
              className={cn(
                "h-8 w-8 p-0 rounded-md transition-colors",
                displayMode === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setDisplayMode("grid")}
            >
              <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "gap-2 sm:gap-3 lg:gap-4",
          displayMode === "stack"
            ? "grid grid-cols-1"
            : "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6",
        )}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            className={cn(
              "cursor-pointer transition-all hover:shadow-md border-2 touch-manipulation active:scale-[0.98] rounded-lg bg-card",
              selectedOrderId === order.id ? "border-primary shadow-md" : "border-border hover:border-primary/50",
            )}
            onClick={() => onOrderSelect(order)}
          >
            <div className={cn(displayMode === "stack" ? "p-2 sm:p-3 lg:p-4" : "p-2 sm:p-2 lg:p-3")}>
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span
                    className={cn(
                      "font-semibold",
                      displayMode === "stack" ? "text-sm sm:text-base lg:text-lg" : "text-xs sm:text-sm",
                    )}
                  >
                    {order.orderNumber}
                  </span>
                  {getStatusBadge(order.status)}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs sm:text-sm">
                  {getTypeIcon(order.type)}
                  <span className={cn("capitalize", displayMode === "stack" ? "hidden sm:inline" : "hidden lg:inline")}>
                    {order.type.replace("-", " ")}
                  </span>
                </div>
              </div>

              <div className="space-y-1 sm:space-y-2 mb-2 sm:mb-3">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "font-medium truncate pr-2",
                      displayMode === "stack" ? "text-xs sm:text-sm lg:text-base" : "text-xs",
                    )}
                  >
                    {order.customerName}
                  </span>
                  {order.tableNumber && (
                    <span className="text-xs flex-shrink-0 px-2 py-1 bg-secondary text-secondary-foreground rounded-md border">
                      Table {order.tableNumber}
                    </span>
                  )}
                </div>

                <div
                  className={cn("text-muted-foreground", displayMode === "stack" ? "text-xs sm:text-sm" : "text-xs")}
                >
                  {order.items.length} item{order.items.length !== 1 ? "s" : ""} • ${order.total.toFixed(2)}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatTimeAgo(order.timeReceived)}</span>
                  {order.estimatedTime && <span>Est. {order.estimatedTime} min</span>}
                </div>
              </div>

              {order.specialInstructions && (displayMode === "stack" || window.innerWidth >= 1024) && (
                <div className="text-xs text-foreground bg-destructive/10 p-2 rounded font-medium">
                  {order.specialInstructions}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <svg
            className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12,6 12,12 16,14" />
          </svg>
          <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">No orders found</h3>
          <p className="text-sm sm:text-base text-muted-foreground px-4">
            Orders will appear here when customers place them.
          </p>
        </div>
      )}
    </div>
  )
}

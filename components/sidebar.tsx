"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ClipboardList,
  Clock,
  CheckCircle,
  Archive,
  MenuIcon,
  Menu,
  BarChart3,
  GraduationCap,
  Languages,
  CreditCard,
  Palette,
} from "lucide-react"
import type { OrderStatus, ViewType } from "@/app/page"

interface SidebarProps {
  activeTab: OrderStatus | "all"
  onTabChange: (tab: OrderStatus | "all") => void
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  isMobile?: boolean
}

export function Sidebar({ activeTab, onTabChange, currentView, onViewChange, isMobile = false }: SidebarProps) {
  const orderTabs = [
    { id: "all" as const, label: "All Orders", icon: ClipboardList, count: 12 },
    { id: "new" as const, label: "New", icon: Clock, count: 3 },
    { id: "in-progress" as const, label: "In Progress", icon: Clock, count: 5 },
    { id: "ready" as const, label: "Ready", icon: CheckCircle, count: 2 },
    { id: "completed" as const, label: "Completed", icon: Archive, count: 2 },
  ]

  const mainNavItems = [
    { id: "orders" as const, label: "Orders", icon: ClipboardList },
    { id: "menu" as const, label: "Menu", icon: Menu },
    { id: "reports" as const, label: "Reports", icon: BarChart3 },
  ]

  const advancedNavItems = [
    { id: "training" as const, label: "Training", icon: GraduationCap },
    { id: "language" as const, label: "Language", icon: Languages },
    { id: "pos" as const, label: "POS Integration", icon: CreditCard },
    { id: "branding" as const, label: "Branding", icon: Palette },
  ]

  return (
    <div
      className={cn(
        "bg-sidebar border-r border-sidebar-border flex flex-col",
        "w-64 sm:w-72 lg:w-64",
        "hidden sm:flex", // Hide on mobile, show mobile bottom nav instead
      )}
    >
      <div className="p-3 sm:p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <MenuIcon className="w-5 h-5 text-sidebar-foreground flex-shrink-0" />
          <span className="font-medium text-sidebar-foreground truncate">Seller Interface</span>
        </div>
      </div>

      <div className="p-3 sm:p-4 border-b border-sidebar-border">
        <h3 className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider mb-3">Order Status</h3>
        <div className="space-y-1 sm:space-y-2">
          {orderTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id && currentView === "orders"

            return (
              <Button
                key={tab.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-10 sm:h-12 text-left text-sm",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                onClick={() => {
                  onViewChange("orders")
                  onTabChange(tab.id)
                }}
              >
                <Icon className="w-4 h-4 mr-2 sm:mr-3 flex-shrink-0" />
                <span className="flex-1 truncate">{tab.label}</span>
                <Badge variant={isActive ? "secondary" : "outline"} className="ml-1 sm:ml-2 text-xs">
                  {tab.count}
                </Badge>
              </Button>
            )
          })}
        </div>
      </div>

      <div className="p-3 sm:p-4 border-b border-sidebar-border">
        <h3 className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider mb-3">Navigation</h3>
        <div className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-9 sm:h-10 text-left text-sm",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="w-4 h-4 mr-2 sm:mr-3" />
                <span className="flex-1 truncate">{item.label}</span>
              </Button>
            )
          })}
        </div>
      </div>

      <div className="p-3 sm:p-4 border-b border-sidebar-border">
        <h3 className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider mb-3">
          Advanced Features
        </h3>
        <div className="space-y-1">
          {advancedNavItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-9 sm:h-10 text-left text-sm",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="w-4 h-4 mr-2 sm:mr-3" />
                <span className="flex-1 truncate">{item.label}</span>
              </Button>
            )
          })}
        </div>
      </div>

      <div className="p-3 sm:p-4 border-t border-sidebar-border mt-auto">
        <div className="text-xs text-sidebar-foreground/70 text-center">{new Date().toLocaleTimeString()}</div>
      </div>
    </div>
  )
}


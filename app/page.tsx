"use client"

import type React from "react"

import { useState } from "react"
import { OrderDashboard } from "@/components/order-dashboard"
import { OrderDetails } from "@/components/order-details"
import { MenuManagement } from "@/components/menu-management"
import { NotificationsPanel } from "@/components/notifications-panel"
import { ReportsAnalytics } from "@/components/reports-analytics"
import { TrainingMode } from "@/components/training-mode"
import { LanguageSettings } from "@/components/language-settings"
import { PosIntegration } from "@/components/pos-integration"
import { BrandingCustomization } from "@/components/branding-customization"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { SettingsPage } from "@/components/settings-page"
import { UserProfilePage } from "@/components/user-profile-page"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import { OrdersTopNav } from "@/components/orders-top-nav"
import {
  mockupOrders,
  mockupMenuItems,
  mockupNotifications,
  mockupTrainingSteps,
  mockupLanguages,
} from "@/lib/mockup-data"

export type OrderStatus = "new" | "in-progress" | "ready" | "completed"
export type OrderType = "dine-in" | "takeout" | "delivery"
export type ViewType =
  | "orders"
  | "menu"
  | "notifications"
  | "reports"
  | "training"
  | "language"
  | "pos"
  | "branding"
  | "settings"
  | "user"

export interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  modifications?: string[]
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  type: OrderType
  status: OrderStatus
  items: OrderItem[]
  total: number
  timeReceived: Date
  estimatedTime?: number
  specialInstructions?: string
  tableNumber?: string
}

export interface MenuItem {
  id: string
  name: string
  category: string
  price: number
  description: string
  available: boolean
  preparationTime: number
  ingredients: string[]
}

export interface Notification {
  id: string
  type: "order" | "system" | "alert"
  title: string
  message: string
  timestamp: Date
  read: boolean
  priority: "low" | "medium" | "high"
}

export interface Language {
  code: string
  name: string
  flag: string
}

export interface BrandSettings {
  restaurantName: string
  primaryColor: string
  secondaryColor: string
  logo?: string
  accentColor: string
}

export interface PosTransaction {
  id: string
  orderId: string
  amount: number
  paymentMethod: string
  status: "pending" | "completed" | "failed"
  timestamp: Date
}

export interface TrainingStep {
  id: string
  title: string
  description: string
  completed: boolean
  action: string
}

export default function SellerInterface() {
  const [orders, setOrders] = useState<Order[]>(mockupOrders)
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockupMenuItems)
  const [notifications, setNotifications] = useState<Notification[]>(mockupNotifications)
  const [languages] = useState<Language[]>(mockupLanguages)
  const [currentLanguage, setCurrentLanguage] = useState<string>("en")
  const [brandSettings, setBrandSettings] = useState<BrandSettings>({
    restaurantName: "Café Deluxe",
    primaryColor: "#d97706",
    secondaryColor: "#92400e",
    accentColor: "#f59e0b",
  })
  const [posTransactions] = useState<PosTransaction[]>([])
  const [trainingSteps, setTrainingSteps] = useState<TrainingStep[]>(mockupTrainingSteps)
  const [isTrainingMode, setIsTrainingMode] = useState<boolean>(false)

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [activeTab, setActiveTab] = useState<OrderStatus | "all">("all")
  const [currentView, setCurrentView] = useState<ViewType>("orders")
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false)

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))

    if (selectedOrder?.id === orderId) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
  }

  const updateMenuItem = (itemId: string, updates: Partial<MenuItem>) => {
    setMenuItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, ...updates } : item)))
  }

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, read: true } : notif)))
  }

  const updateTrainingStep = (stepId: string, completed: boolean) => {
    setTrainingSteps((prev) => prev.map((step) => (step.id === stepId ? { ...step, completed } : step)))
  }

  const updateBrandSettings = (updates: Partial<BrandSettings>) => {
    setBrandSettings((prev) => ({ ...prev, ...updates }))
  }

  const filteredOrders = activeTab === "all" ? orders : orders.filter((order) => order.status === activeTab)

  const renderMainContent = () => {
    switch (currentView) {
      case "menu":
        return <MenuManagement menuItems={menuItems} onUpdateItem={updateMenuItem} />
      case "notifications":
        return <NotificationsPanel notifications={notifications} onMarkAsRead={markNotificationAsRead} />
      case "reports":
        return <ReportsAnalytics orders={orders} menuItems={menuItems} />
      case "training":
        return (
          <TrainingMode
            trainingSteps={trainingSteps}
            onUpdateStep={updateTrainingStep}
            isTrainingMode={isTrainingMode}
            onToggleTrainingMode={setIsTrainingMode}
          />
        )
      case "language":
        return (
          <LanguageSettings
            languages={languages}
            currentLanguage={currentLanguage}
            onLanguageChange={setCurrentLanguage}
          />
        )
      case "pos":
        return <PosIntegration transactions={posTransactions} orders={orders} />
      case "branding":
        return <BrandingCustomization brandSettings={brandSettings} onUpdateSettings={updateBrandSettings} />
      case "settings":
        return <SettingsPage brandSettings={brandSettings} onUpdateSettings={updateBrandSettings} />
      case "user":
        return <UserProfilePage />
      default:
        return (
          <div className="flex-1 flex flex-col lg:flex-row">
            <div className="flex-1 p-3 lg:p-6">
              <OrderDashboard
                orders={filteredOrders}
                onOrderSelect={setSelectedOrder}
                selectedOrderId={selectedOrder?.id}
              />
            </div>

            {selectedOrder && (
              <div className="fixed inset-0 z-50 bg-background lg:relative lg:w-96 lg:border-l lg:border-border lg:z-auto">
                <OrderDetails
                  order={selectedOrder}
                  onStatusUpdate={updateOrderStatus}
                  onClose={() => setSelectedOrder(null)}
                />
              </div>
            )}
          </div>
        )
    }
  }

  return (
    <div
      className="flex h-screen bg-background"
      style={{ "--primary": brandSettings.primaryColor } as React.CSSProperties}
    >
      <div className="block">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          currentView={currentView}
          onViewChange={setCurrentView}
          isMobile={false}
        />
      </div>

      <MobileBottomNav currentView={currentView} onViewChange={setCurrentView} notifications={notifications} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          brandSettings={brandSettings}
          notifications={notifications}
          currentView={currentView}
          onViewChange={setCurrentView}
          onMobileSidebarToggle={() => {}}
        />

        {currentView === "orders" && <OrdersTopNav activeTab={activeTab} onTabChange={setActiveTab} />}

        <div className="flex-1 overflow-auto p-1 sm:p-2 lg:p-4 xl:p-6 pb-20 sm:pb-4">{renderMainContent()}</div>
      </div>
    </div>
  )
}

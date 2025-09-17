"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Settings, Bell, Shield, Database, Wifi, Printer } from "lucide-react"
import { useState } from "react"
import type { BrandSettings } from "@/app/page"

interface SettingsPageProps {
  brandSettings: BrandSettings
  onUpdateSettings: (updates: Partial<BrandSettings>) => void
}

export function SettingsPage({ brandSettings, onUpdateSettings }: SettingsPageProps) {
  const [notifications, setNotifications] = useState({
    orderAlerts: true,
    lowStock: true,
    systemUpdates: false,
    dailyReports: true,
  })

  const [systemSettings, setSystemSettings] = useState({
    autoRefresh: true,
    soundAlerts: true,
    darkMode: false,
    compactView: false,
  })

  const [connectionStatus] = useState({
    pos: "connected",
    printer: "connected",
    internet: "connected",
    database: "connected",
  })

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Restaurant Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Restaurant Settings</CardTitle>
            <CardDescription>Configure your restaurant information and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="restaurant-name">Restaurant Name</Label>
              <Input
                id="restaurant-name"
                value={brandSettings.restaurantName}
                onChange={(e) => onUpdateSettings({ restaurantName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primary-color">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="primary-color"
                  type="color"
                  value={brandSettings.primaryColor}
                  onChange={(e) => onUpdateSettings({ primaryColor: e.target.value })}
                  className="w-16 h-10"
                />
                <Input
                  value={brandSettings.primaryColor}
                  onChange={(e) => onUpdateSettings({ primaryColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>
            <Button className="w-full">Save Restaurant Settings</Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>Manage your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="order-alerts">Order Alerts</Label>
              <Switch
                id="order-alerts"
                checked={notifications.orderAlerts}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, orderAlerts: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="low-stock">Low Stock Alerts</Label>
              <Switch
                id="low-stock"
                checked={notifications.lowStock}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, lowStock: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="system-updates">System Updates</Label>
              <Switch
                id="system-updates"
                checked={notifications.systemUpdates}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, systemUpdates: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="daily-reports">Daily Reports</Label>
              <Switch
                id="daily-reports"
                checked={notifications.dailyReports}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, dailyReports: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              System Settings
            </CardTitle>
            <CardDescription>Configure system behavior and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-refresh">Auto Refresh Orders</Label>
              <Switch
                id="auto-refresh"
                checked={systemSettings.autoRefresh}
                onCheckedChange={(checked) => setSystemSettings((prev) => ({ ...prev, autoRefresh: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sound-alerts">Sound Alerts</Label>
              <Switch
                id="sound-alerts"
                checked={systemSettings.soundAlerts}
                onCheckedChange={(checked) => setSystemSettings((prev) => ({ ...prev, soundAlerts: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode">Dark Mode</Label>
              <Switch
                id="dark-mode"
                checked={systemSettings.darkMode}
                onCheckedChange={(checked) => setSystemSettings((prev) => ({ ...prev, darkMode: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="compact-view">Compact View</Label>
              <Switch
                id="compact-view"
                checked={systemSettings.compactView}
                onCheckedChange={(checked) => setSystemSettings((prev) => ({ ...prev, compactView: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Connection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="w-5 h-5" />
              Connection Status
            </CardTitle>
            <CardDescription>Monitor system connections and integrations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                <span>Database</span>
              </div>
              <Badge variant={connectionStatus.database === "connected" ? "default" : "destructive"}>
                {connectionStatus.database}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4" />
                <span>Receipt Printer</span>
              </div>
              <Badge variant={connectionStatus.printer === "connected" ? "default" : "destructive"}>
                {connectionStatus.printer}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4" />
                <span>Internet</span>
              </div>
              <Badge variant={connectionStatus.internet === "connected" ? "default" : "destructive"}>
                {connectionStatus.internet}
              </Badge>
            </div>
            <Separator />
            <Button variant="outline" className="w-full bg-transparent">
              Test All Connections
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

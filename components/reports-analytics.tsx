"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { Order, MenuItem } from "@/app/page"

interface ReportsAnalyticsProps {
  orders: Order[]
  menuItems: MenuItem[]
}

export function ReportsAnalytics({ orders, menuItems }: ReportsAnalyticsProps) {
  // Sample analytics data
  const todayRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const avgOrderValue = todayRevenue / orders.length || 0
  const avgPrepTime = orders.reduce((sum, order) => sum + (order.estimatedTime || 0), 0) / orders.length || 0

  const ordersByType = [
    { name: "Dine-in", value: orders.filter((o) => o.type === "dine-in").length, color: "#f59e0b" },
    { name: "Takeout", value: orders.filter((o) => o.type === "takeout").length, color: "#10b981" },
    { name: "Delivery", value: orders.filter((o) => o.type === "delivery").length, color: "#3b82f6" },
  ]

  const hourlyData = [
    { hour: "9AM", orders: 5, revenue: 45 },
    { hour: "10AM", orders: 8, revenue: 72 },
    { hour: "11AM", orders: 12, revenue: 108 },
    { hour: "12PM", orders: 18, revenue: 162 },
    { hour: "1PM", orders: 15, revenue: 135 },
    { hour: "2PM", orders: 10, revenue: 90 },
    { hour: "3PM", orders: 7, revenue: 63 },
  ]

  const topItems = menuItems
    .map((item) => ({
      name: item.name,
      orders: Math.floor(Math.random() * 20) + 5,
      revenue: (Math.floor(Math.random() * 20) + 5) * item.price,
    }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 5)

  const maxHourlyOrders = Math.max(...hourlyData.map((d) => d.orders))

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">Track your business performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${todayRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${avgOrderValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">-2.1%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Prep Time</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgPrepTime.toFixed(0)}min</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">-5.3%</span> from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Orders - Simple Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Hourly Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {hourlyData.map((data) => (
                <div key={data.hour} className="flex items-center gap-3">
                  <div className="w-12 text-sm font-medium">{data.hour}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${(data.orders / maxHourlyOrders) * 100}%` }}
                        />
                      </div>
                      <div className="text-sm font-medium w-8">{data.orders}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Order Types - Simple List */}
        <Card>
          <CardHeader>
            <CardTitle>Order Types Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {ordersByType.map((type) => (
                <div key={type.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: type.color }} />
                    <span className="font-medium">{type.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{type.value} orders</span>
                    <Progress value={orders.length > 0 ? (type.value / orders.length) * 100 : 0} className="w-20 h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Selling Items */}
      <Card>
        <CardHeader>
          <CardTitle>Top Selling Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topItems.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                    {index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">${item.revenue.toFixed(2)}</p>
                  <Progress value={(item.orders / topItems[0].orders) * 100} className="w-20 h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

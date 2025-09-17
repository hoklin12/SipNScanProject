"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { CreditCard, Wifi, WifiOff, CheckCircle, AlertCircle, Clock, DollarSign } from "lucide-react"
import type { PosTransaction, Order } from "@/app/page"

interface PosIntegrationProps {
  transactions: PosTransaction[]
  orders: Order[]
}

export function PosIntegration({ transactions, orders }: PosIntegrationProps) {
  const [isConnected, setIsConnected] = useState(true)
  const [autoSync, setAutoSync] = useState(true)
  const [terminalId, setTerminalId] = useState("TERM_001")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "pending":
        return <Clock className="w-4 h-4 text-amber-600" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const totalTransactions = transactions.length
  const completedTransactions = transactions.filter((t) => t.status === "completed").length
  const totalRevenue = transactions.filter((t) => t.status === "completed").reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold">POS Integration</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              {isConnected ? <Wifi className="w-4 h-4 text-green-600" /> : <WifiOff className="w-4 h-4 text-red-600" />}
              <span className="text-sm font-medium">Connection Status</span>
            </div>
            <div className="text-2xl font-bold">{isConnected ? "Connected" : "Disconnected"}</div>
            <Badge variant={isConnected ? "default" : "destructive"} className="mt-2">
              {isConnected ? "Online" : "Offline"}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">Total Transactions</span>
            </div>
            <div className="text-2xl font-bold">{totalTransactions}</div>
            <div className="text-sm text-muted-foreground">{completedTransactions} completed</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">Total Revenue</span>
            </div>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <div className="text-sm text-muted-foreground">Today</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium">Success Rate</span>
            </div>
            <div className="text-2xl font-bold">
              {totalTransactions > 0 ? Math.round((completedTransactions / totalTransactions) * 100) : 0}%
            </div>
            <div className="text-sm text-muted-foreground">
              {totalTransactions - completedTransactions} pending/failed
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest payment transactions from the POS system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => {
                  const order = orders.find((o) => o.id === transaction.orderId)
                  return (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(transaction.status)}
                        <div>
                          <div className="font-medium">Transaction {transaction.id}</div>
                          <div className="text-sm text-muted-foreground">
                            Order {order?.orderNumber} • {order?.customerName}
                          </div>
                          <div className="text-xs text-muted-foreground">{transaction.timestamp.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${transaction.amount.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">{transaction.paymentMethod}</div>
                        <Badge variant="outline" className={getStatusColor(transaction.status)}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">POS Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="terminal-id">Terminal ID</Label>
                <Input
                  id="terminal-id"
                  value={terminalId}
                  onChange={(e) => setTerminalId(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Sync</Label>
                  <div className="text-sm text-muted-foreground">Automatically sync with POS system</div>
                </div>
                <Switch checked={autoSync} onCheckedChange={setAutoSync} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Connection</Label>
                  <div className="text-sm text-muted-foreground">POS system connection status</div>
                </div>
                <Switch checked={isConnected} onCheckedChange={setIsConnected} />
              </div>

              <Button className="w-full">Test Connection</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Credit Card", "Cash", "Mobile Pay", "Gift Card"].map((method) => (
                  <div key={method} className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">{method}</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Active
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Integration Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>API Connection</span>
                  <Badge variant="default">Connected</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Last Sync</span>
                  <span className="text-muted-foreground">2 min ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Version</span>
                  <span className="text-muted-foreground">v2.1.4</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { X, Clock, User, MapPin, MessageSquare, CheckCircle, Play, RotateCcw } from "lucide-react"
import type { Order, OrderStatus } from "@/app/page"

interface OrderDetailsProps {
  order: Order
  onStatusUpdate: (orderId: string, status: OrderStatus) => void
  onClose: () => void
}

export function OrderDetails({ order, onStatusUpdate, onClose }: OrderDetailsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-destructive text-destructive-foreground"
      case "in-progress":
        return "bg-secondary text-secondary-foreground"
      case "ready":
        return "bg-primary text-primary-foreground"
      case "completed":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "dine-in":
        return <User className="w-4 h-4" />
      case "takeout":
        return <Clock className="w-4 h-4" />
      case "delivery":
        return <MapPin className="w-4 h-4" />
      default:
        return <User className="w-4 h-4" />
    }
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
    if (minutes < 1) return "Just now"
    if (minutes === 1) return "1 min ago"
    return `${minutes} min ago`
  }

  const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    switch (currentStatus) {
      case "new":
        return "in-progress"
      case "in-progress":
        return "ready"
      case "ready":
        return "completed"
      default:
        return null
    }
  }

  const getStatusAction = (status: OrderStatus) => {
    switch (status) {
      case "new":
        return { label: "Start Order", icon: Play }
      case "in-progress":
        return { label: "Mark Ready", icon: CheckCircle }
      case "ready":
        return { label: "Complete", icon: CheckCircle }
      default:
        return null
    }
  }

  const nextStatus = getNextStatus(order.status)
  const statusAction = getStatusAction(order.status)

  return (
    <div className="h-full flex flex-col bg-card">
      <div className="p-2 sm:p-3 lg:p-4 border-b border-border flex items-center justify-between">
        <h3 className="text-sm sm:text-base lg:text-lg font-semibold">Order Details</h3>
        <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 sm:h-10 sm:w-10 p-0 touch-manipulation">
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 sm:p-3 lg:p-4 space-y-2 sm:space-y-3 lg:space-y-4">
        {/* Order Header */}
        <Card>
          <CardHeader className="pb-2 sm:pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base sm:text-lg lg:text-xl">{order.orderNumber}</CardTitle>
              <Badge className={getStatusColor(order.status)}>{order.status.replace("-", " ")}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 sm:space-y-3">
            <div className="flex items-center gap-2">
              {getTypeIcon(order.type)}
              <span className="font-medium text-xs sm:text-sm lg:text-base">{order.customerName}</span>
              {order.tableNumber && (
                <Badge variant="outline" className="ml-auto text-xs">
                  Table {order.tableNumber}
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
              <span>Received {formatTimeAgo(order.timeReceived)}</span>
              {order.estimatedTime && <span>Est. {order.estimatedTime} min</span>}
            </div>
          </CardContent>
        </Card>

        {/* Special Instructions */}
        {order.specialInstructions && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Special Instructions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs sm:text-sm text-foreground bg-destructive/10 p-2 sm:p-3 rounded font-medium">
                {order.specialInstructions}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Order Items */}
        <Card>
          <CardHeader className="pb-2 sm:pb-3">
            <CardTitle className="text-xs sm:text-sm">Order Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 sm:space-y-3">
            {order.items.map((item, index) => (
              <div key={item.id}>
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-xs sm:text-sm lg:text-base">{item.quantity}x</span>
                      <span className="text-xs sm:text-sm lg:text-base">{item.name}</span>
                    </div>
                    {item.modifications && item.modifications.length > 0 && (
                      <div className="mt-1 text-xs text-muted-foreground">{item.modifications.join(", ")}</div>
                    )}
                  </div>
                  <span className="font-medium text-xs sm:text-sm lg:text-base flex-shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                {index < order.items.length - 1 && <Separator className="mt-2 sm:mt-3" />}
              </div>
            ))}

            <Separator />

            <div className="flex items-center justify-between font-semibold text-sm sm:text-base lg:text-lg">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="p-2 sm:p-3 lg:p-4 border-t border-border space-y-2 sm:space-y-3">
        {statusAction && nextStatus && (
          <Button
            className="w-full h-11 sm:h-12 text-sm sm:text-base touch-manipulation active:scale-[0.98]"
            onClick={() => onStatusUpdate(order.id, nextStatus)}
          >
            <statusAction.icon className="w-4 h-4 mr-2" />
            {statusAction.label}
          </Button>
        )}

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1 bg-transparent h-10 sm:h-11 touch-manipulation active:scale-[0.98]"
            size="sm"
          >
            <MessageSquare className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="text-xs sm:text-sm">Message</span>
          </Button>
          <Button
            variant="outline"
            className="flex-1 bg-transparent h-10 sm:h-11 touch-manipulation active:scale-[0.98]"
            size="sm"
          >
            <RotateCcw className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="text-xs sm:text-sm">Modify</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

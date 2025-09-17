"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { User, MapPin, Calendar, Clock, Award, Shield } from "lucide-react"
import { useState } from "react"

export function UserProfilePage() {
  const [userProfile, setUserProfile] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@cafedeluxe.com",
    phone: "+1 (555) 123-4567",
    role: "Senior Cashier",
    department: "Front of House",
    employeeId: "EMP-2024-001",
    startDate: "2024-01-15",
    location: "Downtown Location",
    avatar: "/professional-woman-cashier.jpg",
  })

  const [workStats] = useState({
    ordersProcessed: 1247,
    averageOrderTime: "2.3 min",
    customerRating: 4.8,
    shiftsCompleted: 156,
    totalHours: 624,
    certifications: ["POS Systems", "Customer Service", "Food Safety"],
  })

  const [recentActivity] = useState([
    { date: "2024-12-15", action: "Processed 47 orders", shift: "Morning" },
    { date: "2024-12-14", action: "Completed training module", shift: "Evening" },
    { date: "2024-12-13", action: "Handled rush hour efficiently", shift: "Morning" },
    { date: "2024-12-12", action: "Assisted with inventory count", shift: "Afternoon" },
  ])

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center gap-3">
        <User className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Manage your personal and work information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
                <AvatarFallback>
                  {userProfile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">{userProfile.name}</h3>
                <p className="text-muted-foreground">{userProfile.role}</p>
                <Badge variant="outline">{userProfile.department}</Badge>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={userProfile.email}
                  onChange={(e) => setUserProfile((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={userProfile.phone}
                  onChange={(e) => setUserProfile((prev) => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employee-id">Employee ID</Label>
                <Input id="employee-id" value={userProfile.employeeId} disabled />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button>Save Changes</Button>
              <Button variant="outline">Change Password</Button>
            </div>
          </CardContent>
        </Card>

        {/* Work Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Work Statistics
            </CardTitle>
            <CardDescription>Your performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Orders Processed</span>
                <span className="font-semibold">{workStats.ordersProcessed.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg. Order Time</span>
                <span className="font-semibold">{workStats.averageOrderTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Customer Rating</span>
                <span className="font-semibold">{workStats.customerRating}/5.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Shifts Completed</span>
                <span className="font-semibold">{workStats.shiftsCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Hours</span>
                <span className="font-semibold">{workStats.totalHours}h</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Certifications
              </h4>
              <div className="flex flex-wrap gap-1">
                {workStats.certifications.map((cert, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Work Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Work Details
            </CardTitle>
            <CardDescription>Employment information and work location</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Start Date</p>
                  <p className="font-medium">{new Date(userProfile.startDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{userProfile.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Current Shift</p>
                  <p className="font-medium">Morning (6AM - 2PM)</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your recent work activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex flex-col space-y-1 pb-3 border-b border-border last:border-b-0">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{new Date(activity.date).toLocaleDateString()}</span>
                    <span>{activity.shift}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

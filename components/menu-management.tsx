"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Edit, Plus, Clock, DollarSign } from "lucide-react"
import type { MenuItem } from "@/app/page"

interface MenuManagementProps {
  menuItems: MenuItem[]
  onUpdateItem: (itemId: string, updates: Partial<MenuItem>) => void
}

export function MenuManagement({ menuItems, onUpdateItem }: MenuManagementProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  const categories = ["all", ...Array.from(new Set(menuItems.map((item) => item.category)))]
  const filteredItems =
    selectedCategory === "all" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const handleToggleAvailability = (itemId: string, available: boolean) => {
    onUpdateItem(itemId, { available })
  }

  const handleUpdatePrice = (itemId: string, price: number) => {
    onUpdateItem(itemId, { price })
  }

  return (
    <div className="p-3 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-foreground">Menu Management</h1>
          <p className="text-sm lg:text-base text-muted-foreground">Manage your menu items, prices, and availability</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[95vw] max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Menu Item</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Item Name</Label>
                <Input id="name" placeholder="Enter item name" />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="coffee">Coffee</SelectItem>
                    <SelectItem value="pastries">Pastries</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input id="price" type="number" step="0.01" placeholder="0.00" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Item description" />
              </div>
              <Button className="w-full">Add Item</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className="capitalize whitespace-nowrap flex-shrink-0"
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
        {filteredItems.map((item) => (
          <Card key={item.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-2">
                  <CardTitle className="text-base lg:text-lg">{item.name}</CardTitle>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {item.category}
                  </Badge>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={() => setEditingItem(item)} className="flex-shrink-0">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="w-[95vw] max-w-md">
                    <DialogHeader>
                      <DialogTitle>Edit {item.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="edit-price">Price ($)</Label>
                        <Input
                          id="edit-price"
                          type="number"
                          step="0.01"
                          defaultValue={item.price}
                          onChange={(e) => handleUpdatePrice(item.id, Number.parseFloat(e.target.value))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="edit-description">Description</Label>
                        <Textarea id="edit-description" defaultValue={item.description} />
                      </div>
                      <Button className="w-full">Save Changes</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs lg:text-sm text-muted-foreground">{item.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-sm lg:text-base">${item.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs lg:text-sm text-muted-foreground">{item.preparationTime}min</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor={`available-${item.id}`} className="text-sm">
                  Available
                </Label>
                <Switch
                  id={`available-${item.id}`}
                  checked={item.available}
                  onCheckedChange={(checked) => handleToggleAvailability(item.id, checked)}
                />
              </div>

              <div className="pt-2">
                <Badge variant={item.available ? "default" : "secondary"} className="text-xs">
                  {item.available ? "Available" : "Out of Stock"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

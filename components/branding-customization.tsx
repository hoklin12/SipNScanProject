"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Palette, Upload, RotateCcw, Eye } from "lucide-react"
import type { BrandSettings } from "@/app/page"

interface BrandingCustomizationProps {
  brandSettings: BrandSettings
  onUpdateSettings: (updates: Partial<BrandSettings>) => void
}

export function BrandingCustomization({ brandSettings, onUpdateSettings }: BrandingCustomizationProps) {
  const [previewMode, setPreviewMode] = useState(false)
  const [tempSettings, setTempSettings] = useState(brandSettings)

  const colorPresets = [
    { name: "Warm Orange", primary: "#d97706", secondary: "#92400e", accent: "#f59e0b" },
    { name: "Ocean Blue", primary: "#0ea5e9", secondary: "#0284c7", accent: "#38bdf8" },
    { name: "Forest Green", primary: "#059669", secondary: "#047857", accent: "#10b981" },
    { name: "Royal Purple", primary: "#7c3aed", secondary: "#5b21b6", accent: "#8b5cf6" },
    { name: "Cherry Red", primary: "#dc2626", secondary: "#b91c1c", accent: "#ef4444" },
    { name: "Sunset Pink", primary: "#ec4899", secondary: "#be185d", accent: "#f472b6" },
  ]

  const handleColorChange = (field: keyof BrandSettings, value: string) => {
    const updates = { [field]: value }
    setTempSettings((prev) => ({ ...prev, ...updates }))
    if (!previewMode) {
      onUpdateSettings(updates)
    }
  }

  const handleNameChange = (value: string) => {
    const updates = { restaurantName: value }
    setTempSettings((prev) => ({ ...prev, ...updates }))
    if (!previewMode) {
      onUpdateSettings(updates)
    }
  }

  const applyPreset = (preset: (typeof colorPresets)[0]) => {
    const updates = {
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent,
    }
    setTempSettings((prev) => ({ ...prev, ...updates }))
    if (!previewMode) {
      onUpdateSettings(updates)
    }
  }

  const resetToDefaults = () => {
    const defaults = {
      restaurantName: "Café Deluxe",
      primaryColor: "#d97706",
      secondaryColor: "#92400e",
      accentColor: "#f59e0b",
    }
    setTempSettings(defaults)
    onUpdateSettings(defaults)
  }

  const togglePreview = () => {
    if (previewMode) {
      onUpdateSettings(tempSettings)
    }
    setPreviewMode(!previewMode)
  }

  const currentSettings = previewMode ? tempSettings : brandSettings

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Palette className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold">Branding Customization</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={togglePreview}>
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? "Apply Changes" : "Preview Mode"}
          </Button>
          <Button variant="outline" onClick={resetToDefaults}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </div>

      {previewMode && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Preview Mode Active</span>
          </div>
          <p className="text-sm text-blue-700">
            Changes are being previewed. Click "Apply Changes" to save them permanently.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Restaurant Information</CardTitle>
              <CardDescription>Customize your restaurant's name and branding details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="restaurant-name">Restaurant Name</Label>
                <Input
                  id="restaurant-name"
                  value={currentSettings.restaurantName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="mt-1"
                  placeholder="Enter restaurant name"
                />
              </div>

              <div>
                <Label>Logo Upload</Label>
                <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">Drag and drop your logo here, or click to browse</p>
                  <Button variant="outline" size="sm">
                    Choose File
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Color Scheme</CardTitle>
              <CardDescription>Customize the colors used throughout the interface</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="primary-color">Primary Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="primary-color"
                      type="color"
                      value={currentSettings.primaryColor}
                      onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                      className="w-12 h-10 p-1 border rounded"
                    />
                    <Input
                      value={currentSettings.primaryColor}
                      onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                      className="flex-1"
                      placeholder="#d97706"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="secondary-color">Secondary Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="secondary-color"
                      type="color"
                      value={currentSettings.secondaryColor}
                      onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                      className="w-12 h-10 p-1 border rounded"
                    />
                    <Input
                      value={currentSettings.secondaryColor}
                      onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                      className="flex-1"
                      placeholder="#92400e"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="accent-color">Accent Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      id="accent-color"
                      type="color"
                      value={currentSettings.accentColor}
                      onChange={(e) => handleColorChange("accentColor", e.target.value)}
                      className="w-12 h-10 p-1 border rounded"
                    />
                    <Input
                      value={currentSettings.accentColor}
                      onChange={(e) => handleColorChange("accentColor", e.target.value)}
                      className="flex-1"
                      placeholder="#f59e0b"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Color Presets</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                  {colorPresets.map((preset) => (
                    <Button
                      key={preset.name}
                      variant="outline"
                      className="h-auto p-3 flex flex-col items-center gap-2 bg-transparent"
                      onClick={() => applyPreset(preset)}
                    >
                      <div className="flex gap-1">
                        <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: preset.primary }} />
                        <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: preset.secondary }} />
                        <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: preset.accent }} />
                      </div>
                      <span className="text-xs">{preset.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 bg-background">
                <div
                  className="p-3 rounded-lg mb-3 text-white"
                  style={{ backgroundColor: currentSettings.primaryColor }}
                >
                  <h3 className="font-medium">{currentSettings.restaurantName}</h3>
                  <p className="text-sm opacity-90">Seller Interface</p>
                </div>

                <div className="space-y-2">
                  <div
                    className="p-2 rounded text-white text-sm"
                    style={{ backgroundColor: currentSettings.secondaryColor }}
                  >
                    Primary Button
                  </div>
                  <div
                    className="p-2 rounded text-white text-sm"
                    style={{ backgroundColor: currentSettings.accentColor }}
                  >
                    Accent Element
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Branding Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Use high contrast colors for better readability</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Logo should be in PNG format with transparent background</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Recommended logo size: 200x60 pixels</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Colors will be applied across all interface elements</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Current Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Restaurant:</span>
                  <span className="font-medium">{currentSettings.restaurantName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Primary:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border" style={{ backgroundColor: currentSettings.primaryColor }} />
                    <span className="font-mono text-xs">{currentSettings.primaryColor}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>Secondary:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border"
                      style={{ backgroundColor: currentSettings.secondaryColor }}
                    />
                    <span className="font-mono text-xs">{currentSettings.secondaryColor}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>Accent:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border" style={{ backgroundColor: currentSettings.accentColor }} />
                    <span className="font-mono text-xs">{currentSettings.accentColor}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

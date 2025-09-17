"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Languages, Check } from "lucide-react"
import type { Language } from "@/app/page"

interface LanguageSettingsProps {
  languages: Language[]
  currentLanguage: string
  onLanguageChange: (languageCode: string) => void
}

export function LanguageSettings({ languages, currentLanguage, onLanguageChange }: LanguageSettingsProps) {
  const currentLang = languages.find((lang) => lang.code === currentLanguage)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Languages className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold">Language Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Select Interface Language</CardTitle>
              <CardDescription>
                Choose your preferred language for the seller interface. This will update all menus, buttons, and text.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {languages.map((language) => (
                  <Button
                    key={language.code}
                    variant={currentLanguage === language.code ? "default" : "outline"}
                    className="h-16 justify-start p-4"
                    onClick={() => onLanguageChange(language.code)}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <span className="text-2xl">{language.flag}</span>
                      <div className="flex-1 text-left">
                        <div className="font-medium">{language.name}</div>
                        <div className="text-sm opacity-70">{language.code.toUpperCase()}</div>
                      </div>
                      {currentLanguage === language.code && <Check className="w-5 h-5 text-primary-foreground" />}
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Translation Status</CardTitle>
              <CardDescription>Current translation coverage for each language</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {languages.map((language) => (
                  <div key={language.code} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{language.flag}</span>
                      <div>
                        <div className="font-medium">{language.name}</div>
                        <div className="text-sm text-muted-foreground">{language.code.toUpperCase()}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={language.code === "en" ? "default" : "secondary"}>
                        {language.code === "en" ? "100%" : "95%"}
                      </Badge>
                      {language.code === "en" && <Badge variant="outline">Default</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Current Language</CardTitle>
            </CardHeader>
            <CardContent>
              {currentLang && (
                <div className="text-center">
                  <div className="text-4xl mb-2">{currentLang.flag}</div>
                  <div className="font-medium text-lg">{currentLang.name}</div>
                  <div className="text-sm text-muted-foreground">{currentLang.code.toUpperCase()}</div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Language Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Real-time interface translation</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Localized date and time formats</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Currency formatting support</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <p>Right-to-left text support</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                If you notice any translation issues or need additional language support, please contact your system
                administrator.
              </p>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Report Translation Issue
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

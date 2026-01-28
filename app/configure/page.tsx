"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowUpRight, ArrowLeft, Check, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

const vehicles = [
  { 
    id: "terra-x1", 
    name: "TERRA X1", 
    basePrice: 24999, 
    image: "/images/rc-offroad.jpg",
    colors: [
      { id: "stealth-black", name: "Stealth Black", price: 0, hex: "#1a1a1a" },
      { id: "arctic-white", name: "Arctic White", price: 999, hex: "#f5f5f5" },
      { id: "military-green", name: "Military Green", price: 1499, hex: "#3d4f3d" },
      { id: "desert-tan", name: "Desert Tan", price: 1499, hex: "#c4a35a" },
    ],
    batteries: [
      { id: "standard", name: "Standard 5000mAh", price: 0, range: "60 min" },
      { id: "extended", name: "Extended 7000mAh", price: 2999, range: "90 min" },
      { id: "dual", name: "Dual Battery System", price: 5999, range: "120 min" },
    ],
    upgrades: [
      { id: "gps", name: "GPS Navigation Module", price: 3999 },
      { id: "fpv", name: "FPV Camera System", price: 5999 },
      { id: "lights", name: "LED Light Bar Kit", price: 1499 },
      { id: "winch", name: "Recovery Winch", price: 2499 },
      { id: "suspension", name: "Long-Travel Suspension", price: 4999 },
      { id: "protection", name: "Full Armor Kit", price: 2999 },
    ],
  },
]

export default function ConfigurePage() {
  const vehicle = vehicles[0]
  const [selectedColor, setSelectedColor] = useState(vehicle.colors[0])
  const [selectedBattery, setSelectedBattery] = useState(vehicle.batteries[0])
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([])

  const toggleUpgrade = (upgradeId: string) => {
    setSelectedUpgrades(prev => 
      prev.includes(upgradeId) 
        ? prev.filter(id => id !== upgradeId)
        : [...prev, upgradeId]
    )
  }

  const calculateTotal = () => {
    const colorPrice = selectedColor.price
    const batteryPrice = selectedBattery.price
    const upgradesPrice = selectedUpgrades.reduce((total, id) => {
      const upgrade = vehicle.upgrades.find(u => u.id === id)
      return total + (upgrade?.price || 0)
    }, 0)
    return vehicle.basePrice + colorPrice + batteryPrice + upgradesPrice
  }

  const resetConfig = () => {
    setSelectedColor(vehicle.colors[0])
    setSelectedBattery(vehicle.batteries[0])
    setSelectedUpgrades([])
  }

  return (
    <>
      <Navigation />
      <main className="pt-16 lg:pt-20 bg-background min-h-screen">
        {/* Header */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/vehicles/rc-cars" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </Link>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Configure {vehicle.name}</h1>
                  <p className="text-sm text-muted-foreground">Build your perfect machine</p>
                </div>
              </div>
              <Button variant="outline" onClick={resetConfig} className="bg-transparent">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Vehicle Preview */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border">
                <Image
                  src={vehicle.image || "/placeholder.svg"}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                />
                {/* Color indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                  <div 
                    className="w-4 h-4 rounded-full border border-border"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span className="text-xs font-medium text-foreground">{selectedColor.name}</span>
                </div>
              </div>

              {/* Summary Card - Desktop */}
              <div className="hidden lg:block mt-6 p-6 rounded-lg bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-4">Your Configuration</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{vehicle.name} Base</span>
                    <span className="text-foreground">₹{vehicle.basePrice.toLocaleString()}</span>
                  </div>
                  {selectedColor.price > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{selectedColor.name}</span>
                      <span className="text-foreground">+₹{selectedColor.price.toLocaleString()}</span>
                    </div>
                  )}
                  {selectedBattery.price > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{selectedBattery.name}</span>
                      <span className="text-foreground">+₹{selectedBattery.price.toLocaleString()}</span>
                    </div>
                  )}
                  {selectedUpgrades.map(id => {
                    const upgrade = vehicle.upgrades.find(u => u.id === id)
                    return upgrade ? (
                      <div key={id} className="flex justify-between">
                        <span className="text-muted-foreground">{upgrade.name}</span>
                        <span className="text-foreground">+₹{upgrade.price.toLocaleString()}</span>
                      </div>
                    ) : null
                  })}
                  <div className="flex justify-between pt-4 border-t border-border font-bold">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">₹{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
                <Link href="/reserve">
                  <Button className="w-full mt-6 bg-foreground text-background hover:bg-foreground/90">
                    Reserve This Config
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Configuration Options */}
            <div className="space-y-12">
              {/* Color Selection */}
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-4">Exterior Color</h2>
                <div className="grid grid-cols-2 gap-4">
                  {vehicle.colors.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        selectedColor.id === color.id 
                          ? 'border-foreground bg-card' 
                          : 'border-border hover:border-foreground/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full border border-border"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div>
                          <div className="font-medium text-foreground">{color.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {color.price === 0 ? 'Included' : `+₹${color.price.toLocaleString()}`}
                          </div>
                        </div>
                      </div>
                      {selectedColor.id === color.id && (
                        <Check className="absolute top-3 right-3 w-5 h-5 text-foreground" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Battery Selection */}
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-4">Battery Pack</h2>
                <div className="space-y-3">
                  {vehicle.batteries.map((battery) => (
                    <button
                      key={battery.id}
                      type="button"
                      onClick={() => setSelectedBattery(battery)}
                      className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between ${
                        selectedBattery.id === battery.id 
                          ? 'border-foreground bg-card' 
                          : 'border-border hover:border-foreground/30'
                      }`}
                    >
                      <div>
                        <div className="font-medium text-foreground">{battery.name}</div>
                        <div className="text-sm text-muted-foreground">Up to {battery.range} runtime</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">
                          {battery.price === 0 ? 'Included' : `+₹${battery.price.toLocaleString()}`}
                        </div>
                        {selectedBattery.id === battery.id && (
                          <Check className="w-5 h-5 text-foreground ml-auto mt-1" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upgrades */}
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-4">Performance Upgrades</h2>
                <div className="grid grid-cols-2 gap-3">
                  {vehicle.upgrades.map((upgrade) => (
                    <button
                      key={upgrade.id}
                      type="button"
                      onClick={() => toggleUpgrade(upgrade.id)}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        selectedUpgrades.includes(upgrade.id)
                          ? 'border-foreground bg-card' 
                          : 'border-border hover:border-foreground/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-medium text-foreground text-sm">{upgrade.name}</div>
                          <div className="text-sm text-muted-foreground">+₹{upgrade.price.toLocaleString()}</div>
                        </div>
                        {selectedUpgrades.includes(upgrade.id) && (
                          <Check className="w-5 h-5 text-foreground shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Footer */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground">Total</span>
            <span className="text-xl font-bold text-foreground">₹{calculateTotal().toLocaleString()}</span>
          </div>
          <Link href="/reserve">
            <Button className="w-full bg-foreground text-background hover:bg-foreground/90">
              Reserve This Config
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

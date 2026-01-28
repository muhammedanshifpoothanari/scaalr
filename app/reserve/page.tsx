"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowUpRight, ArrowLeft, Check, Shield, Clock, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const vehicles = [
  { id: "terra-x1", name: "TERRA X1", category: "RC Cars", price: "₹24,999", deposit: "₹2,499", image: "/images/rc-offroad.jpg" },
  { id: "rock-sentinel", name: "ROCK SENTINEL", category: "RC Cars", price: "₹32,999", deposit: "₹3,299", image: "/images/rc-crawler.jpg" },
  { id: "velocity-rs", name: "VELOCITY RS", category: "RC Cars", price: "₹18,999", deposit: "₹1,899", image: "/images/rc-offroad.jpg" },
  { id: "aero-v2", name: "AERO V2", category: "Drones", price: "₹89,999", deposit: "₹8,999", image: "/images/drone-aerial.jpg" },
  { id: "scout-pro", name: "SCOUT PRO", category: "Drones", price: "₹1,49,999", deposit: "₹14,999", image: "/images/drone-aerial.jpg" },
  { id: "summit-x", name: "SUMMIT X", category: "Mountain Riders", price: "₹42,999", deposit: "₹4,299", image: "/images/mountain-rider.jpg" },
  { id: "haul-master", name: "HAUL MASTER", category: "Trucks", price: "₹54,999", deposit: "₹5,499", image: "/images/rc-truck.jpg" },
]

const benefits = [
  { icon: Clock, title: "Priority Delivery", description: "Be first in line when your model launches" },
  { icon: Gift, title: "Founder Pricing", description: "Lock in today's price, even if it increases" },
  { icon: Shield, title: "Fully Refundable", description: "100% deposit refund if you change your mind" },
]

export default function ReservePage() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedVehicle && formData.name && formData.email) {
      setSubmitted(true)
    }
  }

  const selectedVehicleData = vehicles.find(v => v.id === selectedVehicle)

  if (submitted && selectedVehicleData) {
    return (
      <>
        <Navigation />
        <main className="pt-16 lg:pt-20 bg-background min-h-screen">
          <div className="max-w-2xl mx-auto px-6 py-24 lg:py-32 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-foreground flex items-center justify-center">
              <Check className="w-8 h-8 text-background" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Reservation Confirmed
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Thank you for reserving the {selectedVehicleData.name}. You&apos;re now part of the SCAALR family.
            </p>
            <div className="mt-8 p-6 rounded-lg bg-card border border-border text-left">
              <h3 className="font-semibold text-foreground">Reservation Details</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle</span>
                  <span className="text-foreground">{selectedVehicleData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reservation #</span>
                  <span className="text-foreground">SCL-{Date.now().toString().slice(-6)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit</span>
                  <span className="text-foreground">{selectedVehicleData.deposit}</span>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              We&apos;ll send confirmation details to {formData.email}
            </p>
            <Link href="/">
              <Button className="mt-8 bg-foreground text-background hover:bg-foreground/90">
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="pt-16 lg:pt-20 bg-background min-h-screen">
        {/* Hero */}
        <section className="py-16 lg:py-24 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Reserve Your SCAALR
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl">
              Secure your spot in line with a fully refundable deposit. 
              Be among the first to experience the future of mobility.
            </p>

            {/* Benefits */}
            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-secondary">
                    <benefit.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{benefit.title}</div>
                    <div className="text-sm text-muted-foreground">{benefit.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reservation Form */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Vehicle Selection */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-foreground text-background' : 'bg-secondary text-muted-foreground'}`}>
                    1
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Choose Your Vehicle</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {vehicles.map((vehicle) => (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() => {
                        setSelectedVehicle(vehicle.id)
                        setStep(2)
                      }}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        selectedVehicle === vehicle.id 
                          ? 'border-foreground bg-card' 
                          : 'border-border hover:border-foreground/30'
                      }`}
                    >
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-secondary mb-3">
                        <Image src={vehicle.image || "/placeholder.svg"} alt={vehicle.name} fill className="object-cover" />
                      </div>
                      <span className="text-xs text-muted-foreground">{vehicle.category}</span>
                      <div className="font-medium text-foreground">{vehicle.name}</div>
                      <div className="text-sm text-muted-foreground">{vehicle.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-foreground text-background' : 'bg-secondary text-muted-foreground'}`}>
                    2
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Your Details</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Adhin Kumar"
                      required
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="adhin@scaalr.com"
                      required
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone (Optional)</label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-foreground mb-2">City</label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Mumbai"
                      className="bg-card border-border"
                    />
                  </div>

                  {selectedVehicleData && (
                    <div className="mt-8 p-6 rounded-lg bg-card border border-border">
                      <h3 className="font-semibold text-foreground">Order Summary</h3>
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{selectedVehicleData.name}</span>
                          <span className="text-foreground">{selectedVehicleData.price}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-border">
                          <span className="text-muted-foreground">Refundable Deposit</span>
                          <span className="font-bold text-foreground">{selectedVehicleData.deposit}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-foreground text-background hover:bg-foreground/90"
                    disabled={!selectedVehicle}
                  >
                    Complete Reservation
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By reserving, you agree to our terms and privacy policy. Deposit is 100% refundable.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

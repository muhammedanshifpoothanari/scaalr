"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, Truck, CheckCircle, Search, ArrowRight } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function OrdersPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [email, setEmail] = useState("")
  const [orderFound, setOrderFound] = useState(false)

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate order lookup
    if (orderNumber && email) {
      setOrderFound(true)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">ORDER TRACKING</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            Track Your Order
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Enter your order details to check the status of your SCAALR delivery.
          </p>
        </div>
      </section>

      {/* Track Form */}
      <section className="py-16 px-6">
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleTrack} className="bg-card border border-border rounded-lg p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Order Number</label>
                <Input
                  required
                  placeholder="e.g., SCL-123456"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="bg-background border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                <Input
                  type="email"
                  required
                  placeholder="The email used for your order"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background border-border"
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                <Search className="w-4 h-4 mr-2" />
                Track Order
              </Button>
            </div>
          </form>

          {/* Order Status (Demo) */}
          {orderFound && (
            <div className="mt-8 bg-card border border-border rounded-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Order Number</p>
                  <p className="text-lg font-semibold text-foreground">{orderNumber}</p>
                </div>
                <span className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full">
                  In Transit
                </span>
              </div>

              {/* Progress */}
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
                
                <div className="relative flex items-start gap-4 pb-8">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center z-10">
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="font-medium text-foreground">Order Confirmed</p>
                    <p className="text-sm text-muted-foreground">Jan 25, 2026 at 10:30 AM</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4 pb-8">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center z-10">
                    <Package className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="font-medium text-foreground">Shipped</p>
                    <p className="text-sm text-muted-foreground">Jan 26, 2026 at 2:15 PM</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4 pb-8">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center z-10">
                    <Truck className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="font-medium text-foreground">In Transit</p>
                    <p className="text-sm text-muted-foreground">Expected delivery: Jan 29, 2026</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center z-10">
                    <CheckCircle className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="font-medium text-muted-foreground">Delivered</p>
                    <p className="text-sm text-muted-foreground">Pending</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Shipping Address</p>
                <p className="text-foreground">123 Example Street, Mumbai 400001, India</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Need Help With Your Order?</h2>
          <p className="text-muted-foreground mb-6">
            Our support team is ready to assist with any order-related questions.
          </p>
          <Link href="/support">
            <Button variant="outline" className="bg-transparent">
              Contact Support
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

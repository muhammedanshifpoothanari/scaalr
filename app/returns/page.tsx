"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RefreshCcw, Package, CreditCard, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const returnReasons = [
  "Changed my mind",
  "Product damaged on arrival",
  "Product not as described",
  "Received wrong item",
  "Product defective",
  "Better price available",
  "Other",
]

export default function ReturnsPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    orderNumber: "",
    email: "",
    reason: "",
    details: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">RETURNS & REFUNDS</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            Easy Returns
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Not satisfied? We make returns simple. Start your return request below.
          </p>
        </div>
      </section>

      {/* Return Policy */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4">
                <RefreshCcw className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">7-Day Returns</h3>
              <p className="text-muted-foreground text-sm">
                Return any unused product within 7 days of delivery for a full refund.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4">
                <Package className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Free Pickup</h3>
              <p className="text-muted-foreground text-sm">
                We&apos;ll arrange free pickup from your location for eligible returns.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4">
                <CreditCard className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Fast Refunds</h3>
              <p className="text-muted-foreground text-sm">
                Refunds processed within 5-7 business days of receiving your return.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Return Form */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-xl mx-auto">
          {step === 1 ? (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-6">Start a Return</h2>
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Order Number
                    </label>
                    <Input
                      required
                      placeholder="e.g., SCL-123456"
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      required
                      placeholder="The email used for your order"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Reason for Return
                    </label>
                    <select
                      required
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground"
                    >
                      <option value="">Select a reason</option>
                      {returnReasons.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Details (optional)
                    </label>
                    <Textarea
                      rows={4}
                      placeholder="Provide any additional information..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="bg-background border-border"
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Submit Return Request
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Return Request Submitted</h2>
              <p className="text-muted-foreground mb-6">
                We&apos;ve received your return request for order <strong>{formData.orderNumber}</strong>. 
                You&apos;ll receive an email with pickup instructions within 24 hours.
              </p>
              <div className="bg-secondary/50 rounded-lg p-4 mb-6">
                <p className="text-sm text-foreground">
                  <strong>Return ID:</strong> RTN-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/orders">
                  <Button variant="outline" className="bg-transparent">
                    Track Return Status
                  </Button>
                </Link>
                <Link href="/">
                  <Button>
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Have Questions?</h2>
          <p className="text-muted-foreground mb-6">
            Check our FAQ for answers to common return and refund questions.
          </p>
          <Link href="/faq">
            <Button variant="outline" className="bg-transparent">
              View FAQ
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

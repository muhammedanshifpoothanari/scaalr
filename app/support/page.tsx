"use client"

import React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  FileText, 
  Wrench, 
  Package,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const supportOptions = [
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    availability: "Available 9 AM - 9 PM IST",
    action: "Start Chat",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with a support specialist",
    availability: "+91 1800-123-4567",
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Send us a detailed message",
    availability: "support@scaalr.com",
    action: "Send Email",
  },
]

const quickLinks = [
  {
    icon: FileText,
    title: "Track Your Order",
    description: "Check the status of your order or delivery",
    href: "/orders",
  },
  {
    icon: Wrench,
    title: "Book Service",
    description: "Schedule maintenance or repairs",
    href: "/service",
  },
  {
    icon: Package,
    title: "Returns & Refunds",
    description: "Start a return or check refund status",
    href: "/returns",
  },
]

const serviceLocations = [
  {
    city: "Mumbai",
    address: "SCAALR Hub, Bandra Kurla Complex, Mumbai 400051",
    phone: "+91 22-1234-5678",
    hours: "10 AM - 8 PM",
  },
  {
    city: "Delhi",
    address: "SCAALR Center, Connaught Place, New Delhi 110001",
    phone: "+91 11-1234-5678",
    hours: "10 AM - 8 PM",
  },
  {
    city: "Bangalore",
    address: "SCAALR Tech Park, Whitefield, Bangalore 560066",
    phone: "+91 80-1234-5678",
    hours: "10 AM - 8 PM",
  },
]

export default function SupportPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderNumber: "",
    category: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Support ticket submitted! We'll get back to you within 24 hours.")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">SUPPORT</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            We&apos;re Here to Help
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Get the support you need through your preferred channel. Our team is ready to assist.
          </p>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportOptions.map((option) => (
              <div
                key={option.title}
                className="bg-card border border-border rounded-lg p-6 hover:border-muted-foreground/50 transition-colors"
              >
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                  <option.icon className="w-6 h-6 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{option.title}</h3>
                <p className="text-muted-foreground mb-2">{option.description}</p>
                <p className="text-sm text-accent mb-4">{option.availability}</p>
                <Button variant="outline" className="w-full bg-transparent">
                  {option.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="bg-card border border-border rounded-lg p-6 hover:border-muted-foreground/50 transition-colors group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center mb-4">
                      <link.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{link.title}</h3>
                    <p className="text-sm text-muted-foreground">{link.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Submit a Request</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-card border-border"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Order Number (optional)</label>
                  <Input
                    placeholder="e.g., SCL-123456"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-card border border-border rounded-md text-foreground"
                  >
                    <option value="">Select a category</option>
                    <option value="order">Order Issue</option>
                    <option value="product">Product Question</option>
                    <option value="service">Service Request</option>
                    <option value="return">Return/Refund</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <Textarea
                    required
                    rows={5}
                    placeholder="Describe your issue or question..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-card border-border"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Submit Request
                </Button>
              </form>
            </div>

            {/* Service Locations */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Visit Us</h2>
              <p className="text-muted-foreground mb-8">
                Stop by one of our service centers for in-person support.
              </p>

              <div className="space-y-6">
                {serviceLocations.map((location) => (
                  <div key={location.city} className="bg-card border border-border rounded-lg p-5">
                    <h3 className="font-semibold text-foreground mb-3">{location.city}</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                        <span>{location.address}</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{location.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{location.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Looking for Quick Answers?</h2>
          <p className="text-muted-foreground mb-6">
            Check our FAQ for instant answers to common questions.
          </p>
          <Link href="/faq">
            <Button variant="outline" size="lg" className="bg-transparent">
              Browse FAQ
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

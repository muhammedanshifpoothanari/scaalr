"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Get in Touch
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Join the Future
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Whether you&apos;re interested in our products, partnership opportunities, 
              or joining our team — we want to hear from you.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Email</div>
                  <a href="mailto:hello@scaalr.tech" className="text-muted-foreground hover:text-foreground transition-colors">
                    hello@scaalr.tech
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Headquarters</div>
                  <span className="text-muted-foreground">
                    San Francisco, California
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Press Inquiries</div>
                  <a href="mailto:press@scaalr.tech" className="text-muted-foreground hover:text-foreground transition-colors">
                    press@scaalr.tech
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter / Reserve Form */}
          <div className="lg:pl-8">
            <div className="p-8 rounded-lg border border-border bg-background">
              <h3 className="text-xl font-semibold text-foreground tracking-tight">
                Reserve Your Spot
              </h3>
              <p className="mt-3 text-muted-foreground">
                Be first in line when our products launch. Early access, exclusive updates, 
                and founder pricing for our community.
              </p>

              {submitted ? (
                <div className="mt-8 p-4 rounded-lg bg-secondary text-center">
                  <p className="text-foreground font-medium">Welcome to SCAALR.</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    We&apos;ll be in touch with exclusive updates.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  <div>
                    <label htmlFor="email" className="sr-only">Email address</label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-foreground text-background hover:bg-foreground/90"
                  >
                    Join the Waitlist
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              )}

              <p className="mt-6 text-xs text-muted-foreground text-center">
                No spam. Unsubscribe anytime.
              </p>
            </div>

            {/* Social proof */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">2,847</span> people have already reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

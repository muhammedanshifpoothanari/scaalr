"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const vehicleLinks = [
  { href: "/vehicles/rc-cars", label: "RC Cars" },
  { href: "/vehicles/drones", label: "Drones" },
  { href: "/vehicles/mountain-riders", label: "Mountain Riders" },
  { href: "/vehicles/trucks", label: "Trucks" },
]

const navLinks = [
  { href: "/parts", label: "Parts" },
  { href: "/rental", label: "Rental" },
  { href: "/service", label: "Service" },
  { href: "/careers", label: "Careers" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [vehiclesOpen, setVehiclesOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl lg:text-2xl font-bold tracking-[0.2em] text-foreground">
              SCAALR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Vehicles Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide"
                onMouseEnter={() => setVehiclesOpen(true)}
                onMouseLeave={() => setVehiclesOpen(false)}
              >
                Vehicles
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 pt-2 transition-all duration-200 ${vehiclesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onMouseEnter={() => setVehiclesOpen(true)}
                onMouseLeave={() => setVehiclesOpen(false)}
              >
                <div className="w-48 py-2 bg-card border border-border rounded-lg shadow-lg">
                  {vehicleLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="my-2 border-t border-border" />
                  <Link
                    href="/vehicles"
                    className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    View All Vehicles
                  </Link>
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/configure">
              <Button
                variant="outline"
                className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background transition-all bg-transparent"
              >
                Configure
              </Button>
            </Link>
            <Link href="/reserve">
              <Button>
                Reserve
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-2">
              {/* Mobile Vehicles Section */}
              <div className="mb-2">
                <div className="px-2 py-1 text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
                  Vehicles
                </div>
                {vehicleLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="my-2 border-t border-border" />

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              
              <div className="mt-4 mx-4 flex gap-3">
                <Link href="/configure" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-foreground/20 text-foreground hover:bg-foreground hover:text-background bg-transparent"
                  >
                    Configure
                  </Button>
                </Link>
                <Link href="/reserve" className="flex-1">
                  <Button className="w-full">
                    Reserve
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

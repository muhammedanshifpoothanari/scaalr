import Image from "next/image"
import { ArrowUpRight, Mountain, Timer, Battery, Gauge, Cog, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Mountain Riders | SCAALR",
  description: "Extreme terrain vehicles built for the toughest mountain trails and off-road adventures.",
}

const mountainRiders = [
  {
    id: "summit-x",
    name: "SUMMIT X",
    tagline: "Peak Performance",
    description: "The ultimate mountain conqueror. Designed for steep inclines, rocky terrain, and extreme elevation changes.",
    price: "₹42,999",
    image: "/images/mountain-rider.jpg",
    specs: [
      { icon: Mountain, label: "Max Incline", value: "75°" },
      { icon: Timer, label: "Runtime", value: "120 min" },
      { icon: Battery, label: "Battery", value: "10000mAh" },
      { icon: Shield, label: "Protection", value: "Full Armor" },
    ],
    features: ["Hill Descent Control", "Trail Camera", "Altitude Sensor", "All-Terrain Tires", "Recovery Hooks", "LED Trail Lights"],
  },
  {
    id: "ridge-runner",
    name: "RIDGE RUNNER",
    tagline: "Trail Blazer",
    description: "Agile trail machine built for winding mountain paths. Quick reflexes and precise handling for technical terrain.",
    price: "₹36,999",
    image: "/images/mountain-rider.jpg",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "35 mph" },
      { icon: Timer, label: "Runtime", value: "90 min" },
      { icon: Cog, label: "Suspension", value: "Long Travel" },
      { icon: Shield, label: "Chassis", value: "Aluminum" },
    ],
    features: ["Quick Steering", "Trail Mode", "Jump Dampening", "GoPro Mount", "Skid Plates", "Beadlock Wheels"],
  },
  {
    id: "alpine-beast",
    name: "ALPINE BEAST",
    tagline: "Snow & Ice Master",
    description: "Cold weather specialist with heated battery compartment and snow-specific traction system.",
    price: "₹48,999",
    image: "/images/mountain-rider.jpg",
    specs: [
      { icon: Mountain, label: "Snow Depth", value: "12 inches" },
      { icon: Timer, label: "Runtime", value: "75 min" },
      { icon: Battery, label: "Heated", value: "Yes" },
      { icon: Shield, label: "Temp Range", value: "-20°C" },
    ],
    features: ["Heated Battery", "Snow Tracks", "Ice Spikes", "Thermal Camera", "Avalanche Beacon", "Emergency GPS"],
  },
]

export default function MountainRidersPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Extreme Terrain
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              Mountain Riders
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              Built for the peaks. SCAALR mountain riders conquer trails that others won&apos;t even attempt.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {mountainRiders.map((rider, index) => (
              <article key={rider.id} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={rider.image || "/placeholder.svg"}
                    alt={rider.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-accent">
                    {rider.tagline}
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                    {rider.name}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {rider.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {rider.specs.map((spec) => (
                      <div key={spec.label} className="p-4 rounded-lg bg-card border border-border">
                        <spec.icon className="w-5 h-5 text-muted-foreground" />
                        <div className="mt-2 text-2xl font-bold text-foreground">{spec.value}</div>
                        <div className="text-xs text-muted-foreground tracking-wide">{spec.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {rider.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-xs font-medium tracking-wide text-foreground bg-secondary rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-8 flex items-center gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting at</div>
                      <div className="text-3xl font-bold text-foreground">{rider.price}</div>
                    </div>
                    <Button className="bg-foreground text-background hover:bg-foreground/90">
                      Reserve Now
                      <ArrowUpRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trail Guide CTA */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-foreground">Find the best trails near you</h3>
          <p className="mt-4 text-muted-foreground">SCAALR Trail Maps - community-sourced terrain data</p>
          <Button variant="outline" className="mt-6 bg-transparent">
            Explore Trails
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}

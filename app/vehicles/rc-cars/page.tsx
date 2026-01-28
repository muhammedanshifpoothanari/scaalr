import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Battery, Gauge, Timer, Shield, Wifi, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "RC Cars | SCAALR",
  description: "High-performance RC vehicles engineered for extreme terrain and autonomous capabilities.",
}

const rcCars = [
  {
    id: "terra-x1",
    name: "TERRA X1",
    tagline: "Conquer Any Terrain",
    description: "Our flagship off-road RC vehicle. Engineered for extreme terrain with all-wheel drive, adaptive suspension, and autonomous navigation capabilities.",
    price: "₹24,999",
    image: "/images/rc-offroad.jpg",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "45 mph" },
      { icon: Timer, label: "Runtime", value: "60 min" },
      { icon: Battery, label: "Battery", value: "5000mAh LiPo" },
      { icon: Shield, label: "Rating", value: "IP67 Waterproof" },
    ],
    features: ["4WD System", "Adaptive Suspension", "GPS Navigation", "App Control", "Terrain Mapping", "Night Mode"],
  },
  {
    id: "rock-sentinel",
    name: "ROCK SENTINEL",
    tagline: "Master the Impossible",
    description: "Ultimate rock crawler with articulating chassis and intelligent terrain mapping. Built to climb what others can't.",
    price: "₹32,999",
    image: "/images/rc-crawler.jpg",
    specs: [
      { icon: Gauge, label: "Climb Angle", value: "85°" },
      { icon: Timer, label: "Runtime", value: "90 min" },
      { icon: Battery, label: "Battery", value: "7000mAh LiPo" },
      { icon: Shield, label: "Rating", value: "IP68 Waterproof" },
    ],
    features: ["Articulating Chassis", "Terrain AI", "Live Streaming", "Winch System", "Portal Axles", "Diff Locks"],
  },
  {
    id: "velocity-rs",
    name: "VELOCITY RS",
    tagline: "Pure Speed",
    description: "Track-focused speed machine designed for competitive racing. Aerodynamic body, brushless power, and precision handling.",
    price: "₹18,999",
    image: "/images/rc-offroad.jpg",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "70 mph" },
      { icon: Timer, label: "Runtime", value: "30 min" },
      { icon: Battery, label: "Battery", value: "4000mAh LiPo" },
      { icon: Cpu, label: "Motor", value: "Brushless 4000KV" },
    ],
    features: ["Aero Package", "Racing Suspension", "Telemetry System", "Quick-Swap Battery", "Carbon Chassis", "Adjustable Wing"],
  },
]

export default function RCCarsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Vehicle Lineup
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              RC Cars
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              From blistering speed runs to rock-crawling extremes. SCAALR RC cars are engineered 
              to outperform in every environment.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {rcCars.map((car, index) => (
              <article key={car.id} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={car.image || "/placeholder.svg"}
                    alt={car.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-accent">
                    {car.tagline}
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                    {car.name}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {car.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {car.specs.map((spec) => (
                      <div key={spec.label} className="p-4 rounded-lg bg-card border border-border">
                        <spec.icon className="w-5 h-5 text-muted-foreground" />
                        <div className="mt-2 text-2xl font-bold text-foreground">{spec.value}</div>
                        <div className="text-xs text-muted-foreground tracking-wide">{spec.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {car.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-xs font-medium tracking-wide text-foreground bg-secondary rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-8 flex items-center gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting at</div>
                      <div className="text-3xl font-bold text-foreground">{car.price}</div>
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

      {/* Compare CTA */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-foreground">Not sure which one fits your style?</h3>
          <p className="mt-4 text-muted-foreground">Compare all RC cars side by side</p>
          <Button variant="outline" className="mt-6 bg-transparent">
            Compare Models
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}

import Image from "next/image"
import { ArrowUpRight, Truck, Timer, Battery, Package, Gauge, Weight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Trucks | SCAALR",
  description: "Commercial-grade RC trucks for hauling, towing, and heavy-duty applications.",
}

const trucks = [
  {
    id: "haul-master",
    name: "HAUL MASTER",
    tagline: "Heavy Duty Hauler",
    description: "Semi-truck configuration with detachable trailer. Built for heavy loads and long-distance transport demonstrations.",
    price: "₹54,999",
    image: "/images/rc-truck.jpg",
    specs: [
      { icon: Weight, label: "Payload", value: "5 kg" },
      { icon: Timer, label: "Runtime", value: "180 min" },
      { icon: Truck, label: "Trailer", value: "Included" },
      { icon: Battery, label: "Battery", value: "15000mAh" },
    ],
    features: ["Articulated Trailer", "Air Brakes Sound", "Working Lights", "Reversing Camera", "Load Sensors", "Convoy Mode"],
  },
  {
    id: "cargo-king",
    name: "CARGO KING",
    tagline: "Delivery Excellence",
    description: "Box truck design perfect for delivery simulations. Automated loading dock compatibility and route planning.",
    price: "₹38,999",
    image: "/images/rc-truck.jpg",
    specs: [
      { icon: Package, label: "Cargo Vol", value: "8L" },
      { icon: Timer, label: "Runtime", value: "120 min" },
      { icon: Gauge, label: "Speed", value: "25 mph" },
      { icon: Battery, label: "Battery", value: "8000mAh" },
    ],
    features: ["Roll-up Door", "Loading Ramp", "Route Planning", "Delivery Mode", "Package Sensor", "Horn & Beeps"],
  },
  {
    id: "dump-titan",
    name: "DUMP TITAN",
    tagline: "Construction Power",
    description: "Hydraulic dump truck with functional bed. Perfect for construction site demonstrations and sandbox operations.",
    price: "₹44,999",
    image: "/images/rc-truck.jpg",
    specs: [
      { icon: Weight, label: "Dump Load", value: "3 kg" },
      { icon: Timer, label: "Runtime", value: "90 min" },
      { icon: Gauge, label: "Hydraulic", value: "Yes" },
      { icon: Battery, label: "Battery", value: "10000mAh" },
    ],
    features: ["Hydraulic Bed", "Sound System", "Dust Protection", "Work Lights", "Backup Alarm", "Traction Control"],
  },
]

export default function TrucksPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Commercial Fleet
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              Trucks
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              Commercial-grade hauling power. SCAALR trucks bring real logistics capabilities 
              to scale model operations.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {trucks.map((truck, index) => (
              <article key={truck.id} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={truck.image || "/placeholder.svg"}
                    alt={truck.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-accent">
                    {truck.tagline}
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                    {truck.name}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {truck.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {truck.specs.map((spec) => (
                      <div key={spec.label} className="p-4 rounded-lg bg-card border border-border">
                        <spec.icon className="w-5 h-5 text-muted-foreground" />
                        <div className="mt-2 text-2xl font-bold text-foreground">{spec.value}</div>
                        <div className="text-xs text-muted-foreground tracking-wide">{spec.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {truck.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-xs font-medium tracking-wide text-foreground bg-secondary rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-8 flex items-center gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting at</div>
                      <div className="text-3xl font-bold text-foreground">{truck.price}</div>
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

      {/* Fleet Solutions CTA */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-foreground">Building a fleet?</h3>
          <p className="mt-4 text-muted-foreground">Contact us for bulk pricing and custom configurations</p>
          <Button variant="outline" className="mt-6 bg-transparent">
            Fleet Inquiry
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}

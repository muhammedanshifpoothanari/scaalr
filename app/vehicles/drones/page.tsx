import Image from "next/image"
import { ArrowUpRight, Camera, Timer, Compass, Wind, Radio, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Drones | SCAALR",
  description: "Autonomous aerial platforms with advanced obstacle avoidance and cinematic capabilities.",
}

const drones = [
  {
    id: "aero-v2",
    name: "AERO V2",
    tagline: "Cinematic Excellence",
    description: "Precision aerial platform with advanced obstacle avoidance, cinematic stabilization, and 8K recording capabilities.",
    price: "₹89,999",
    image: "/images/drone-aerial.jpg",
    specs: [
      { icon: Camera, label: "Camera", value: "8K/60fps" },
      { icon: Timer, label: "Flight Time", value: "40 min" },
      { icon: Compass, label: "Range", value: "15 km" },
      { icon: Wind, label: "Wind Resist", value: "Level 6" },
    ],
    features: ["3-Axis Gimbal", "Obstacle Sensing", "Follow Me", "Waypoint Flight", "Night Vision", "LiveStream 4K"],
  },
  {
    id: "scout-pro",
    name: "SCOUT PRO",
    tagline: "Professional Surveying",
    description: "Industrial-grade drone for mapping, surveying, and inspection. RTK precision and thermal imaging capabilities.",
    price: "₹1,49,999",
    image: "/images/drone-aerial.jpg",
    specs: [
      { icon: Camera, label: "Sensors", value: "RGB + Thermal" },
      { icon: Timer, label: "Flight Time", value: "55 min" },
      { icon: Compass, label: "Accuracy", value: "RTK 2cm" },
      { icon: Radio, label: "Transmission", value: "OcuSync 3.0" },
    ],
    features: ["LiDAR Module", "Thermal Camera", "RTK Positioning", "Mission Planning", "3D Mapping", "Inspection Mode"],
  },
  {
    id: "phantom-fpv",
    name: "PHANTOM FPV",
    tagline: "Racing Redefined",
    description: "High-speed FPV racing drone with sub-20ms latency. Built for competitive racing and freestyle flying.",
    price: "₹34,999",
    image: "/images/drone-aerial.jpg",
    specs: [
      { icon: Eye, label: "Latency", value: "<20ms" },
      { icon: Wind, label: "Top Speed", value: "140 km/h" },
      { icon: Timer, label: "Flight Time", value: "15 min" },
      { icon: Camera, label: "Camera", value: "1080p/120fps" },
    ],
    features: ["HD Digital FPV", "Acro Mode", "Turtle Mode", "Blackbox Logger", "Replaceable Arms", "Quick-Tune PID"],
  },
]

export default function DronesPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Aerial Platform
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              Drones
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              From cinematic masterpieces to industrial surveying. SCAALR drones deliver 
              unmatched performance in the skies.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {drones.map((drone, index) => (
              <article key={drone.id} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={drone.image || "/placeholder.svg"}
                    alt={drone.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-accent">
                    {drone.tagline}
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                    {drone.name}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {drone.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {drone.specs.map((spec) => (
                      <div key={spec.label} className="p-4 rounded-lg bg-card border border-border">
                        <spec.icon className="w-5 h-5 text-muted-foreground" />
                        <div className="mt-2 text-2xl font-bold text-foreground">{spec.value}</div>
                        <div className="text-xs text-muted-foreground tracking-wide">{spec.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {drone.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-xs font-medium tracking-wide text-foreground bg-secondary rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-8 flex items-center gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting at</div>
                      <div className="text-3xl font-bold text-foreground">{drone.price}</div>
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

      {/* Flight Training CTA */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-foreground">New to drones?</h3>
          <p className="mt-4 text-muted-foreground">Join our SCAALR Flight Academy for free training</p>
          <Button variant="outline" className="mt-6 bg-transparent">
            Learn to Fly
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}

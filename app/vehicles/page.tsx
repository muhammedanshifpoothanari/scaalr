import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "All Vehicles | SCAALR",
  description: "Explore the complete SCAALR vehicle lineup - RC Cars, Drones, Mountain Riders, and Trucks.",
}

const vehicleCategories = [
  {
    id: "rc-cars",
    name: "RC Cars",
    tagline: "Speed & Precision",
    description: "From blistering speed runs to rock-crawling extremes. Engineered to outperform in every environment.",
    image: "/images/rc-offroad.jpg",
    href: "/vehicles/rc-cars",
    modelCount: 3,
  },
  {
    id: "drones",
    name: "Drones",
    tagline: "Command the Skies",
    description: "Cinematic excellence to industrial surveying. Unmatched performance in the air.",
    image: "/images/drone-aerial.jpg",
    href: "/vehicles/drones",
    modelCount: 3,
  },
  {
    id: "mountain-riders",
    name: "Mountain Riders",
    tagline: "Conquer Any Peak",
    description: "Built for the peaks. Conquer trails that others won't even attempt.",
    image: "/images/mountain-rider.jpg",
    href: "/vehicles/mountain-riders",
    modelCount: 3,
  },
  {
    id: "trucks",
    name: "Trucks",
    tagline: "Heavy Duty Power",
    description: "Commercial-grade hauling power. Real logistics capabilities at scale.",
    image: "/images/rc-truck.jpg",
    href: "/vehicles/trucks",
    modelCount: 3,
  },
]

export default function VehiclesPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Complete Lineup
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              All Vehicles
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              From ground to sky, every SCAALR vehicle is a statement of engineering excellence. 
              Explore our complete range.
            </p>
          </div>
        </div>
      </section>

      {/* Vehicle Categories Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {vehicleCategories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-border"
              >
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
                    {category.tagline}
                  </span>
                  <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-foreground">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-muted-foreground max-w-md">
                    {category.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {category.modelCount} Models
                    </span>
                    <span className="flex items-center gap-2 text-sm font-medium text-foreground group-hover:gap-3 transition-all">
                      Explore
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-foreground">12+</div>
              <div className="mt-2 text-sm text-muted-foreground">Vehicle Models</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-foreground">4</div>
              <div className="mt-2 text-sm text-muted-foreground">Categories</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-foreground">2026</div>
              <div className="mt-2 text-sm text-muted-foreground">New Launches</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-foreground">2030</div>
              <div className="mt-2 text-sm text-muted-foreground">Full Scale Target</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

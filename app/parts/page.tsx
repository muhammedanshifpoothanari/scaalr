import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowUpRight, Search, Filter, Battery, Cog, CircuitBoard, Disc, Radio, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const metadata = {
  title: "Parts & Accessories | SCAALR",
  description: "Genuine SCAALR parts and premium accessories for all vehicles and drones.",
}

const categories = [
  { id: "batteries", name: "Batteries & Power", icon: Battery, count: 48 },
  { id: "motors", name: "Motors & ESCs", icon: Cog, count: 36 },
  { id: "electronics", name: "Electronics", icon: CircuitBoard, count: 64 },
  { id: "wheels", name: "Wheels & Tires", icon: Disc, count: 52 },
  { id: "transmitters", name: "Transmitters", icon: Radio, count: 24 },
  { id: "cameras", name: "Cameras & FPV", icon: Camera, count: 32 },
]

const featuredParts = [
  {
    id: "battery-5000",
    name: "SCAALR Power Cell 5000",
    category: "Batteries",
    price: "₹4,999",
    originalPrice: "₹5,999",
    image: "/images/spare-parts.jpg",
    badge: "Best Seller",
  },
  {
    id: "motor-brushless",
    name: "X-Series Brushless Motor",
    category: "Motors",
    price: "₹3,499",
    image: "/images/spare-parts.jpg",
    badge: "New",
  },
  {
    id: "esc-pro",
    name: "Pro ESC 120A",
    category: "Electronics",
    price: "₹6,999",
    image: "/images/spare-parts.jpg",
  },
  {
    id: "wheels-terrain",
    name: "All-Terrain Wheel Set",
    category: "Wheels",
    price: "₹2,499",
    image: "/images/spare-parts.jpg",
  },
  {
    id: "transmitter-pro",
    name: "SCAALR TX Pro Controller",
    category: "Transmitters",
    price: "₹12,999",
    image: "/images/spare-parts.jpg",
    badge: "Premium",
  },
  {
    id: "fpv-camera",
    name: "FPV Camera Module 4K",
    category: "Cameras",
    price: "₹8,499",
    image: "/images/spare-parts.jpg",
  },
  {
    id: "suspension-kit",
    name: "Long-Travel Suspension Kit",
    category: "Chassis",
    price: "₹5,999",
    image: "/images/spare-parts.jpg",
  },
  {
    id: "led-kit",
    name: "RGB LED Light Bar Kit",
    category: "Accessories",
    price: "₹1,999",
    image: "/images/spare-parts.jpg",
  },
]

const compatibleVehicles = [
  "TERRA X1",
  "ROCK SENTINEL",
  "VELOCITY RS",
  "AERO V2",
  "SCOUT PRO",
  "PHANTOM FPV",
  "SUMMIT X",
  "HAUL MASTER",
]

export default function PartsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16 lg:pt-20 bg-background min-h-screen">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="max-w-2xl">
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                  Genuine Parts
                </span>
                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
                  Parts & Accessories
                </h1>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Keep your SCAALR vehicles performing at their peak. Genuine parts, 
                  premium accessories, and expert support.
                </p>
              </div>

              {/* Search Bar */}
              <div className="flex gap-3 w-full lg:w-auto">
                <div className="relative flex-1 lg:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search parts..." 
                    className="pl-10 bg-card border-border"
                  />
                </div>
                <Button variant="outline" className="bg-transparent">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground mb-6">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/parts/${category.id}`}
                  className="group p-4 rounded-lg bg-card border border-border hover:border-foreground/20 transition-colors"
                >
                  <category.icon className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <div className="mt-3 font-medium text-foreground">{category.name}</div>
                  <div className="text-xs text-muted-foreground">{category.count} items</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Vehicle Compatibility Filter */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Filter by Vehicle
            </h2>
            <div className="flex flex-wrap gap-2">
              {compatibleVehicles.map((vehicle) => (
                <button
                  key={vehicle}
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-muted-foreground border border-border rounded-full hover:border-foreground/20 hover:text-foreground transition-colors"
                >
                  {vehicle}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Parts Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">Featured Parts</h2>
              <Button variant="outline" className="bg-transparent">
                View All
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredParts.map((part) => (
                <article key={part.id} className="group">
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-card border border-border">
                    <Image
                      src={part.image || "/placeholder.svg"}
                      alt={part.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {part.badge && (
                      <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium bg-foreground text-background rounded">
                        {part.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-xs text-muted-foreground">{part.category}</span>
                    <h3 className="mt-1 font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                      {part.name}
                    </h3>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-bold text-foreground">{part.price}</span>
                      {part.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {part.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Support Banner */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-foreground">100%</div>
                <div className="mt-1 text-muted-foreground">Genuine Parts</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-foreground">1 Year</div>
                <div className="mt-1 text-muted-foreground">Parts Warranty</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="mt-1 text-muted-foreground">Tech Support</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

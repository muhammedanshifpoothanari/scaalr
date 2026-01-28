import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowUpRight, Calendar, MapPin, Clock, Shield, Users, Truck, Plane, Mountain } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Rental Services | SCAALR",
  description: "Rent SCAALR vehicles for events, filming, corporate activities, and personal adventures.",
}

const rentalCategories = [
  {
    id: "personal",
    title: "Personal Rentals",
    description: "Try before you buy. Rent any SCAALR vehicle for a day or weekend adventure.",
    icon: Users,
    startingPrice: "₹999/day",
  },
  {
    id: "events",
    title: "Event Packages",
    description: "RC racing events, drone shows, and corporate team building activities.",
    icon: Calendar,
    startingPrice: "₹9,999/event",
  },
  {
    id: "filming",
    title: "Film & Production",
    description: "Professional-grade drones and camera vehicles for cinematic productions.",
    icon: Plane,
    startingPrice: "₹14,999/day",
  },
  {
    id: "fleet",
    title: "Fleet Rental",
    description: "Bulk rentals for research, education, and commercial demonstrations.",
    icon: Truck,
    startingPrice: "Custom Quote",
  },
]

const popularRentals = [
  {
    id: "aero-v2",
    name: "AERO V2 Drone",
    category: "Aerial",
    pricePerDay: "₹2,999",
    pricePerWeek: "₹14,999",
    image: "/images/drone-aerial.jpg",
    includes: ["Controller", "3 Batteries", "Carrying Case", "Insurance"],
  },
  {
    id: "terra-x1",
    name: "TERRA X1",
    category: "Off-Road",
    pricePerDay: "₹1,499",
    pricePerWeek: "₹7,499",
    image: "/images/rc-offroad.jpg",
    includes: ["Controller", "2 Batteries", "Tool Kit", "Insurance"],
  },
  {
    id: "summit-x",
    name: "SUMMIT X",
    category: "Mountain",
    pricePerDay: "₹1,999",
    pricePerWeek: "₹9,999",
    image: "/images/mountain-rider.jpg",
    includes: ["Controller", "3 Batteries", "Recovery Kit", "Insurance"],
  },
  {
    id: "fleet-pack",
    name: "Racing Fleet (5 cars)",
    category: "Events",
    pricePerDay: "₹4,999",
    pricePerWeek: "₹24,999",
    image: "/images/rental-fleet.jpg",
    includes: ["5 Controllers", "10 Batteries", "Charging Station", "Track Barriers"],
  },
]

const rentalLocations = [
  { city: "Mumbai", address: "SCAALR Experience Center, Bandra West", available: true },
  { city: "Delhi", address: "SCAALR Hub, Connaught Place", available: true },
  { city: "Bangalore", address: "SCAALR Tech Park, Whitefield", available: true },
  { city: "Chennai", address: "Coming Soon", available: false },
  { city: "Hyderabad", address: "Coming Soon", available: false },
]

export default function RentalPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16 lg:pt-20 bg-background min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                  Experience First
                </span>
                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
                  Rent the Future
                </h1>
                <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                  Try any SCAALR vehicle before you commit. From personal adventures to 
                  professional productions, we have rental options for every need.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button className="bg-foreground text-background hover:bg-foreground/90">
                    Book Now
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    View Fleet
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/rental-fleet.jpg"
                  alt="SCAALR Rental Fleet"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Rental Categories */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-12">Rental Programs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rentalCategories.map((category) => (
                <div 
                  key={category.id}
                  className="p-6 rounded-lg bg-card border border-border hover:border-foreground/20 transition-colors"
                >
                  <category.icon className="w-8 h-8 text-foreground" />
                  <h3 className="mt-4 text-xl font-bold text-foreground">{category.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">Starting at</span>
                    <div className="text-lg font-bold text-foreground">{category.startingPrice}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Rentals */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-bold text-foreground">Popular Rentals</h2>
              <Button variant="outline" className="bg-transparent">
                View All
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularRentals.map((rental) => (
                <article key={rental.id} className="group bg-background rounded-lg border border-border overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={rental.image || "/placeholder.svg"}
                      alt={rental.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium bg-background/90 text-foreground rounded">
                      {rental.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground">{rental.name}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <div className="text-lg font-bold text-foreground">{rental.pricePerDay}</div>
                        <div className="text-xs text-muted-foreground">per day</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-muted-foreground">{rental.pricePerWeek}</div>
                        <div className="text-xs text-muted-foreground">per week</div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="text-xs text-muted-foreground mb-2">Includes:</div>
                      <div className="flex flex-wrap gap-1">
                        {rental.includes.slice(0, 3).map((item) => (
                          <span key={item} className="px-2 py-0.5 text-xs bg-secondary rounded text-foreground">
                            {item}
                          </span>
                        ))}
                        {rental.includes.length > 3 && (
                          <span className="px-2 py-0.5 text-xs text-muted-foreground">
                            +{rental.includes.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-foreground text-background hover:bg-foreground/90">
                      Reserve
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pickup Locations */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-12">Pickup Locations</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rentalLocations.map((location) => (
                <div 
                  key={location.city}
                  className={`p-6 rounded-lg border ${location.available ? 'bg-card border-border' : 'bg-secondary/50 border-border/50'}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{location.city}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{location.address}</p>
                    </div>
                    <MapPin className={`w-5 h-5 ${location.available ? 'text-foreground' : 'text-muted-foreground'}`} />
                  </div>
                  {location.available ? (
                    <div className="mt-4 flex items-center gap-2 text-sm text-foreground">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Available Now
                    </div>
                  ) : (
                    <div className="mt-4 text-sm text-muted-foreground">
                      Opening 2026
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-12 text-center">How Rental Works</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Choose", description: "Select your vehicle and rental duration" },
                { step: "02", title: "Book", description: "Reserve online with instant confirmation" },
                { step: "03", title: "Pickup", description: "Collect from your nearest SCAALR center" },
                { step: "04", title: "Enjoy", description: "Experience the future of mobility" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="text-4xl font-bold text-muted-foreground/30">{item.step}</div>
                  <h3 className="mt-4 text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold text-foreground">Ready to experience SCAALR?</h3>
            <p className="mt-4 text-muted-foreground">Book your rental today and feel the future</p>
            <Button className="mt-6 bg-foreground text-background hover:bg-foreground/90">
              Start Booking
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

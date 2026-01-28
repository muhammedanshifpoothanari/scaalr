import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { 
  ArrowUpRight, 
  Wrench, 
  Clock, 
  Shield, 
  Truck, 
  MapPin, 
  Phone, 
  Calendar,
  CheckCircle2,
  Settings,
  Zap,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Service Centers | SCAALR",
  description: "Expert maintenance, repairs, and upgrades for all SCAALR vehicles at our certified service centers.",
}

const services = [
  {
    id: "maintenance",
    title: "Scheduled Maintenance",
    description: "Regular checkups to keep your vehicle performing at peak. Includes motor inspection, battery health check, and firmware updates.",
    icon: Settings,
    price: "₹999",
    duration: "1-2 hours",
  },
  {
    id: "repairs",
    title: "Repairs & Diagnostics",
    description: "Expert diagnosis and repair for any issue. From motor replacements to electronic repairs, we fix it all.",
    icon: Wrench,
    price: "From ₹499",
    duration: "Same day",
  },
  {
    id: "upgrades",
    title: "Performance Upgrades",
    description: "Boost your vehicle with premium upgrades. Motor swaps, suspension tuning, and custom modifications.",
    icon: Zap,
    price: "Custom",
    duration: "1-3 days",
  },
  {
    id: "restoration",
    title: "Full Restoration",
    description: "Bring old SCAALR vehicles back to factory condition. Complete teardown, rebuild, and refresh.",
    icon: RefreshCw,
    price: "From ₹9,999",
    duration: "5-7 days",
  },
]

const serviceCenters = [
  {
    id: "mumbai",
    city: "Mumbai",
    name: "SCAALR Service Hub Mumbai",
    address: "Plot 42, Bandra Kurla Complex, Bandra East",
    phone: "+91 22 1234 5678",
    hours: "Mon-Sat: 10AM - 8PM",
    services: ["All Services", "Express Lane", "Parts Store"],
    type: "Flagship",
  },
  {
    id: "delhi",
    city: "Delhi NCR",
    name: "SCAALR Service Center Delhi",
    address: "A-12, Sector 18, Noida",
    phone: "+91 11 1234 5678",
    hours: "Mon-Sat: 10AM - 7PM",
    services: ["All Services", "Parts Store"],
    type: "Full Service",
  },
  {
    id: "bangalore",
    city: "Bangalore",
    name: "SCAALR Tech Service Bangalore",
    address: "Embassy Tech Village, Outer Ring Road, Bellandur",
    phone: "+91 80 1234 5678",
    hours: "Mon-Sat: 9AM - 8PM",
    services: ["All Services", "Express Lane", "Drone Specialist"],
    type: "Flagship",
  },
  {
    id: "pune",
    city: "Pune",
    name: "SCAALR Service Point Pune",
    address: "Magarpatta City, Hadapsar",
    phone: "+91 20 1234 5678",
    hours: "Mon-Fri: 10AM - 6PM",
    services: ["Maintenance", "Basic Repairs"],
    type: "Service Point",
  },
]

const warrantyFeatures = [
  { title: "1 Year Standard", description: "All vehicles covered for manufacturing defects" },
  { title: "Extended Plans", description: "Up to 3 years of comprehensive coverage available" },
  { title: "Accidental Damage", description: "Optional protection against crashes and water damage" },
  { title: "Battery Guarantee", description: "80% capacity retention guaranteed for 2 years" },
]

export default function ServicePage() {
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
                  Expert Care
                </span>
                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
                  Service Centers
                </h1>
                <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                  Factory-trained technicians. Genuine parts. Industry-leading warranty. 
                  Your SCAALR vehicles deserve the best care.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button className="bg-foreground text-background hover:bg-foreground/90">
                    Book Service
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    Find Location
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/service-center.jpg"
                  alt="SCAALR Service Center"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Offered */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl font-bold text-foreground">Our Services</h2>
              <p className="mt-4 text-muted-foreground">
                From routine maintenance to complete restorations, our certified technicians handle it all.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <div 
                  key={service.id}
                  className="p-6 rounded-lg bg-card border border-border hover:border-foreground/20 transition-colors"
                >
                  <service.icon className="w-8 h-8 text-foreground" />
                  <h3 className="mt-4 text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-foreground">{service.price}</div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {service.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Promise */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-12 text-center">The SCAALR Service Promise</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Wrench, title: "Certified Technicians", description: "Factory-trained experts only" },
                { icon: Shield, title: "Genuine Parts", description: "100% authentic SCAALR components" },
                { icon: Clock, title: "Quick Turnaround", description: "Most repairs same-day" },
                { icon: Truck, title: "Pickup & Delivery", description: "Free for flagship centers" },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary">
                    <item.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Center Locations */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-bold text-foreground">Service Center Locations</h2>
              <Button variant="outline" className="bg-transparent">
                View Map
                <MapPin className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {serviceCenters.map((center) => (
                <div 
                  key={center.id}
                  className="p-6 rounded-lg bg-card border border-border hover:border-foreground/20 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                        center.type === 'Flagship' 
                          ? 'bg-foreground text-background' 
                          : 'bg-secondary text-foreground'
                      }`}>
                        {center.type}
                      </span>
                      <h3 className="mt-3 text-xl font-bold text-foreground">{center.city}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{center.name}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground">{center.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="text-sm text-muted-foreground">{center.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="text-sm text-muted-foreground">{center.hours}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                      {center.services.map((service) => (
                        <span key={service} className="px-2 py-1 text-xs bg-secondary rounded text-foreground">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full mt-6 bg-foreground text-background hover:bg-foreground/90">
                    <Calendar className="mr-2 w-4 h-4" />
                    Book Appointment
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warranty Section */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                  Peace of Mind
                </span>
                <h2 className="mt-4 text-3xl font-bold text-foreground">
                  SCAALR Warranty & Protection
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Every SCAALR vehicle comes with comprehensive warranty coverage. 
                  Extend your protection with our premium plans.
                </p>

                <div className="mt-8 space-y-4">
                  {warrantyFeatures.map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 shrink-0" />
                      <div>
                        <div className="font-medium text-foreground">{feature.title}</div>
                        <div className="text-sm text-muted-foreground">{feature.description}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button className="mt-8 bg-foreground text-background hover:bg-foreground/90">
                  View Warranty Plans
                  <ArrowUpRight className="ml-2 w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-lg bg-background border border-border text-center">
                  <div className="text-4xl font-bold text-foreground">98%</div>
                  <div className="mt-2 text-sm text-muted-foreground">Customer Satisfaction</div>
                </div>
                <div className="p-6 rounded-lg bg-background border border-border text-center">
                  <div className="text-4xl font-bold text-foreground">24hr</div>
                  <div className="mt-2 text-sm text-muted-foreground">Avg. Repair Time</div>
                </div>
                <div className="p-6 rounded-lg bg-background border border-border text-center">
                  <div className="text-4xl font-bold text-foreground">50+</div>
                  <div className="mt-2 text-sm text-muted-foreground">Certified Technicians</div>
                </div>
                <div className="p-6 rounded-lg bg-background border border-border text-center">
                  <div className="text-4xl font-bold text-foreground">10K+</div>
                  <div className="mt-2 text-sm text-muted-foreground">Vehicles Serviced</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold text-foreground">Need service for your SCAALR?</h3>
            <p className="mt-4 text-muted-foreground">Book online or call us for same-day appointments</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Button className="bg-foreground text-background hover:bg-foreground/90">
                Book Online
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" className="bg-transparent">
                <Phone className="mr-2 w-4 h-4" />
                1800-SCAALR-HELP
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

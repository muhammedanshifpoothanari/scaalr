import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle, Clock, Wrench, ArrowRight } from "lucide-react"
import Link from "next/link"

const warrantyPlans = [
  {
    name: "Standard",
    duration: "1 Year",
    price: "Included",
    features: [
      "Manufacturing defects coverage",
      "Free repairs at service centers",
      "Replacement for unrepairable items",
      "Phone and email support",
    ],
    included: true,
  },
  {
    name: "Extended",
    duration: "2 Years",
    price: "Rs 1,499",
    features: [
      "Everything in Standard",
      "Extended coverage period",
      "Priority service appointments",
      "Free annual maintenance",
    ],
    included: false,
  },
  {
    name: "Complete Care",
    duration: "3 Years",
    price: "Rs 2,999",
    features: [
      "Everything in Extended",
      "Accidental damage protection",
      "Free pickup and delivery",
      "Loaner vehicle during repairs",
      "24/7 priority support",
    ],
    included: false,
    popular: true,
  },
]

const coverage = [
  {
    icon: CheckCircle,
    title: "What&apos;s Covered",
    items: [
      "Motor and drivetrain defects",
      "Electronic component failures",
      "Battery defects (not wear)",
      "Structural frame issues",
      "Controller malfunctions",
      "Firmware-related problems",
    ],
  },
  {
    icon: Clock,
    title: "What&apos;s Not Covered",
    items: [
      "Physical damage from crashes",
      "Water damage (unless rated)",
      "Modifications or tampering",
      "Normal wear and tear",
      "Cosmetic damage",
      "Third-party accessories",
    ],
  },
]

export default function WarrantyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto bg-secondary rounded-full flex items-center justify-center mb-6">
            <Shield className="w-8 h-8 text-foreground" />
          </div>
          <p className="text-sm tracking-widest text-muted-foreground mb-4">WARRANTY</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            Protection You Can Trust
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every SCAALR vehicle comes with comprehensive warranty coverage. 
            Upgrade for extended protection and peace of mind.
          </p>
        </div>
      </section>

      {/* Warranty Plans */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Warranty Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {warrantyPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card border rounded-lg p-8 ${
                  plan.popular ? "border-accent" : "border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="text-muted-foreground">{plan.duration}</p>
                  <p className="mt-4 text-3xl font-bold text-foreground">{plan.price}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.included ? "outline" : "default"}
                >
                  {plan.included ? "Included with Purchase" : "Add to Vehicle"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Details */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Coverage Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coverage.map((section) => (
              <div key={section.title} className="bg-card border border-border rounded-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <section.icon className="w-6 h-6 text-foreground" />
                  <h3 className="text-xl font-semibold text-foreground">{section.title.replace("&apos;", "'")}</h3>
                </div>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Claim */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">How to Claim</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4 text-foreground font-bold">
                1
              </div>
              <h3 className="font-semibold text-foreground mb-2">Contact Support</h3>
              <p className="text-sm text-muted-foreground">
                Reach out via phone, email, or live chat with your order details.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4 text-foreground font-bold">
                2
              </div>
              <h3 className="font-semibold text-foreground mb-2">Get Diagnosed</h3>
              <p className="text-sm text-muted-foreground">
                Our team will diagnose the issue remotely or at a service center.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4 text-foreground font-bold">
                3
              </div>
              <h3 className="font-semibold text-foreground mb-2">Repair or Replace</h3>
              <p className="text-sm text-muted-foreground">
                We&apos;ll repair your vehicle or replace it if repair isn&apos;t possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <Wrench className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-4">Need Warranty Service?</h2>
          <p className="text-muted-foreground mb-6">
            Book a service appointment or contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/service">
              <Button size="lg">
                Book Service
              </Button>
            </Link>
            <Link href="/support">
              <Button size="lg" variant="outline" className="bg-transparent">
                Contact Support
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

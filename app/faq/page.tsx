"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ChevronDown, Search } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const faqCategories = [
  {
    id: "ordering",
    name: "Ordering & Payment",
    faqs: [
      {
        question: "How do I place an order?",
        answer: "You can order directly through our website by selecting your vehicle, configuring options, and proceeding to checkout. You can also reserve a vehicle with a refundable deposit and complete your order later.",
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, debit cards, UPI, net banking, and EMI options through our banking partners. For fleet orders, we also offer invoice-based payments.",
      },
      {
        question: "Can I cancel my order?",
        answer: "Yes, you can cancel your order within 7 days of placing it for a full refund. After 7 days, cancellation may be subject to a processing fee depending on production status.",
      },
      {
        question: "How long does delivery take?",
        answer: "Standard delivery takes 5-7 business days for in-stock items. Custom configured vehicles may take 2-3 weeks. Express delivery is available in select cities for an additional fee.",
      },
    ],
  },
  {
    id: "products",
    name: "Products & Features",
    faqs: [
      {
        question: "What is the range of your RC vehicles?",
        answer: "Our RC vehicles have a control range of 200-500 meters depending on the model. The TERRA X1 offers up to 300m range, while our pro-level vehicles like VELOCITY RS reach up to 500m.",
      },
      {
        question: "Are your drones suitable for beginners?",
        answer: "Yes! Our AERO V2 and SCOUT PRO models feature beginner-friendly flight modes with altitude hold, GPS return-to-home, and obstacle avoidance to help new pilots learn safely.",
      },
      {
        question: "What is the battery life?",
        answer: "Battery life varies by model. RC cars typically run 30-60 minutes per charge. Drones offer 25-45 minutes of flight time. All vehicles come with fast-charging technology.",
      },
      {
        question: "Can I upgrade my vehicle later?",
        answer: "Absolutely! All SCAALR vehicles are designed with modular components. You can upgrade motors, batteries, controllers, and more through our parts shop or service centers.",
      },
    ],
  },
  {
    id: "service",
    name: "Service & Support",
    faqs: [
      {
        question: "What warranty do you offer?",
        answer: "All SCAALR vehicles come with a 1-year comprehensive warranty covering manufacturing defects. Extended warranty plans up to 3 years are available for purchase.",
      },
      {
        question: "How do I get my vehicle serviced?",
        answer: "You can book a service appointment online or visit any SCAALR Service Center. We offer pickup and delivery service in select cities for your convenience.",
      },
      {
        question: "Do you offer spare parts?",
        answer: "Yes, genuine SCAALR parts are available through our online parts shop and at all service centers. We stock parts for all current and previous generation vehicles.",
      },
      {
        question: "What if my vehicle is damaged?",
        answer: "Contact our support team or visit a service center. We offer repair services for all types of damage. Accidental damage coverage is available as an add-on protection plan.",
      },
    ],
  },
  {
    id: "rental",
    name: "Rental Services",
    faqs: [
      {
        question: "How does rental work?",
        answer: "Browse available vehicles, select your rental period, and pick up from any SCAALR location. Rentals include insurance and basic maintenance. Return the vehicle at the end of your rental period.",
      },
      {
        question: "Is there a security deposit?",
        answer: "Yes, a refundable security deposit is required for all rentals. The amount varies by vehicle type and rental duration. The deposit is refunded within 5-7 business days after return.",
      },
      {
        question: "Can I rent for events?",
        answer: "Yes! We offer special event packages for corporate events, birthday parties, and film productions. Contact our events team for custom packages and on-site support.",
      },
      {
        question: "What if I damage a rental vehicle?",
        answer: "Basic insurance is included with all rentals. Minor wear is expected and covered. For significant damage, the repair cost may be deducted from your security deposit. Full coverage insurance is available.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredCategories = faqCategories.map((category) => ({
    ...category,
    faqs: category.faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.faqs.length > 0)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">HELP CENTER</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            How Can We Help?
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about SCAALR products, services, and support.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 text-lg bg-card border-border"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {filteredCategories.map((category) => (
            <div key={category.id} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{category.name}</h2>
              <div className="space-y-3">
                {category.faqs.map((faq, index) => {
                  const itemId = `${category.id}-${index}`
                  const isOpen = openItems.includes(itemId)

                  return (
                    <div
                      key={itemId}
                      className="bg-card border border-border rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
                      >
                        <span className="font-medium text-foreground">{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No results found for &ldquo;{searchQuery}&rdquo;</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground mb-8">
            Our support team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/support">
              <Button size="lg">Contact Support</Button>
            </Link>
            <Link href="/#contact">
              <Button size="lg" variant="outline" className="bg-transparent">
                Send a Message
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

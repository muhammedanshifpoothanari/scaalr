"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const products = [
  {
    id: "terra-x1",
    name: "TERRA X1",
    category: "Off-Road RC",
    description: "Engineered for extreme terrain. All-wheel drive, adaptive suspension, and autonomous navigation capabilities.",
    specs: ["45 mph top speed", "4WD system", "60 min runtime"],
    image: "/images/rc-offroad.jpg",
  },
  {
    id: "aero-v2",
    name: "AERO V2",
    category: "Autonomous Drone",
    description: "Precision aerial platform with advanced obstacle avoidance and cinematic stabilization.",
    specs: ["8K camera", "40 min flight", "15km range"],
    image: "/images/drone-aerial.jpg",
  },
  {
    id: "rock-sentinel",
    name: "ROCK SENTINEL",
    category: "Crawler Series",
    description: "Ultimate rock crawler with articulating chassis and intelligent terrain mapping.",
    specs: ["85° climb angle", "Waterproof IP68", "GPS tracking"],
    image: "/images/rc-crawler.jpg",
  },
]

export function Products() {
  return (
    <section id="products" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Product Lineup
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Built for the Uncharted
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Each SCAALR product is a statement of engineering excellence. Designed to perform where others fail.
          </p>
        </div>

        {/* Products Grid */}
        <div className="mt-16 grid gap-8 lg:gap-12">
          {products.map((product, index) => (
            <article
              key={product.id}
              className="group relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center p-6 lg:p-8 rounded-lg border border-border hover:border-foreground/20 transition-colors bg-card"
            >
              {/* Image */}
              <div className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
                  {product.category}
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                  {product.name}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Specs */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1.5 text-xs font-medium tracking-wide text-foreground bg-secondary rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button
                  type="button"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors group/btn"
                >
                  <span className="tracking-wide">Learn More</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            More models launching throughout 2025
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide border border-foreground/20 rounded-full text-foreground hover:bg-foreground hover:text-background transition-all"
          >
            View Full Lineup
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

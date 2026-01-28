"use client"

import { Zap, Target, Cpu, Globe } from "lucide-react"

const pillars = [
  {
    icon: Target,
    title: "Purpose-Driven Design",
    description: "Every line, every curve, every component exists for a reason. We eliminate the unnecessary to amplify what matters.",
  },
  {
    icon: Cpu,
    title: "Autonomous Intelligence",
    description: "Our vehicles think, adapt, and evolve. Machine learning algorithms that get smarter with every journey.",
  },
  {
    icon: Zap,
    title: "Electric Future",
    description: "Zero emissions, maximum performance. We're proving that sustainable transportation doesn't compromise on power.",
  },
  {
    icon: Globe,
    title: "Scalable Platform",
    description: "From 1:10 scale to full-size vehicles. The same engineering principles, the same design language, any size.",
  },
]

const timeline = [
  { year: "2025", milestone: "SCAALR Founded", description: "RC and drone product lines launched" },
  { year: "2026", milestone: "Autonomous Systems", description: "Full self-navigation capabilities" },
  { year: "2027", milestone: "Commercial Fleet", description: "B2B delivery and logistics drones" },
  { year: "2030", milestone: "Full-Scale Automotive", description: "First SCAALR passenger vehicle" },
]

export function Vision() {
  return (
    <section id="vision" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Our Vision
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
            Building the Scaalr of Transportation
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
            An axiom is a truth so fundamental it requires no proof. We&apos;re not just building vehicles — 
            we&apos;re establishing the self-evident standard for how the world will move.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors bg-background"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary text-foreground mb-6">
                <pillar.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <h3 className="text-center text-xl font-semibold text-foreground mb-12 tracking-tight">
            The Road Ahead
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-6 left-0 right-0 h-px bg-border hidden lg:block" />
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {timeline.map((item, index) => (
                <div key={item.year} className="relative">
                  {/* Dot */}
                  <div className="hidden lg:block absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-foreground border-4 border-background" />
                  
                  <div className="lg:pt-12 text-center lg:text-left">
                    <span className="text-2xl font-bold text-foreground tracking-tight">
                      {item.year}
                    </span>
                    <h4 className="mt-2 text-base font-semibold text-foreground">
                      {item.milestone}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

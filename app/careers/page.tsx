"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, MapPin, Clock, Users, Zap, Heart, Rocket } from "lucide-react"
import { useState } from "react"

const departments = [
  { id: "all", name: "All Departments" },
  { id: "engineering", name: "Engineering" },
  { id: "design", name: "Design" },
  { id: "operations", name: "Operations" },
  { id: "marketing", name: "Marketing" },
]

const jobs = [
  {
    id: 1,
    title: "RC Vehicle Engineer",
    department: "engineering",
    location: "Mumbai, India",
    type: "Full-time",
    description: "Design and develop next-generation RC vehicle systems with cutting-edge technology.",
  },
  {
    id: 2,
    title: "Drone Systems Architect",
    department: "engineering",
    location: "Bangalore, India",
    type: "Full-time",
    description: "Lead the architecture and development of autonomous drone systems.",
  },
  {
    id: 3,
    title: "Industrial Designer",
    department: "design",
    location: "Mumbai, India",
    type: "Full-time",
    description: "Create bold, futuristic designs for our vehicle lineup.",
  },
  {
    id: 4,
    title: "UX/UI Designer",
    department: "design",
    location: "Remote",
    type: "Full-time",
    description: "Design intuitive digital experiences for our apps and configurator.",
  },
  {
    id: 5,
    title: "Service Center Manager",
    department: "operations",
    location: "Delhi, India",
    type: "Full-time",
    description: "Lead operations at our flagship service center.",
  },
  {
    id: 6,
    title: "Supply Chain Coordinator",
    department: "operations",
    location: "Pune, India",
    type: "Full-time",
    description: "Manage parts inventory and supplier relationships.",
  },
  {
    id: 7,
    title: "Brand Marketing Manager",
    department: "marketing",
    location: "Mumbai, India",
    type: "Full-time",
    description: "Build and grow the SCAALR brand across all channels.",
  },
  {
    id: 8,
    title: "Content Creator",
    department: "marketing",
    location: "Remote",
    type: "Contract",
    description: "Create engaging video content showcasing our vehicles.",
  },
]

const benefits = [
  {
    icon: Zap,
    title: "Innovation First",
    description: "Work on cutting-edge technology that will define the future of transportation.",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health coverage and wellness programs for you and your family.",
  },
  {
    icon: Users,
    title: "Team Culture",
    description: "Join a diverse, passionate team united by a shared vision.",
  },
  {
    icon: Rocket,
    title: "Growth Path",
    description: "Clear career progression with mentorship and learning opportunities.",
  },
]

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredJobs = jobs.filter((job) => {
    const matchesDept = selectedDept === "all" || job.department === selectedDept
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesDept && matchesSearch
  })

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">CAREERS</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight text-balance">
            Build the Future
            <br />
            <span className="text-muted-foreground">With Us</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join SCAALR and help shape the future of transportation. We&apos;re looking for 
            passionate individuals who believe that great ideas have no limits.
          </p>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <blockquote className="text-xl md:text-2xl text-foreground italic leading-relaxed">
              &ldquo;At SCAALR, we don&apos;t hire based on experience alone. We hire dreamers, 
              builders, and people who see possibilities where others see obstacles. 
              If you believe you can help us change the world, we want to hear from you.&rdquo;
            </blockquote>
            <cite className="mt-6 block text-muted-foreground not-italic">
              — Adhin, Founder & CEO
            </cite>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why SCAALR?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-12 h-12 mx-auto bg-secondary rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Open Positions</h2>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <Input
              placeholder="Search positions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="md:w-80 bg-card border-border"
            />
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <Button
                  key={dept.id}
                  variant={selectedDept === dept.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDept(dept.id)}
                  className={selectedDept === dept.id ? "" : "bg-transparent"}
                >
                  {dept.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Job List */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-muted-foreground/50 transition-colors group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{job.description}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Button className="shrink-0 group/btn">
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No positions found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Don&apos;t See Your Role?</h2>
          <p className="text-muted-foreground mb-8">
            We&apos;re always looking for exceptional talent. Send us your resume and tell us how you can contribute.
          </p>
          <Button size="lg" variant="outline" className="bg-transparent">
            Send Open Application
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}

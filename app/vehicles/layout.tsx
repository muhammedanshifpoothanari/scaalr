import React from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function VehiclesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navigation />
      <main className="pt-16 lg:pt-20">{children}</main>
      <Footer />
    </>
  )
}

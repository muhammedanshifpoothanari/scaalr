import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Vision } from "@/components/vision"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navigation />
      <Hero />
      <Products />
      <Vision />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}

import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Professional from "@/components/sections/Professional"
import Services from "@/components/sections/Services"
import WhoIsItFor from "@/components/sections/WhoIsItFor"
import TheOffice from "@/components/sections/TheOffice"
import Location from "@/components/sections/Location"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Professional />
      <Services />
      <WhoIsItFor />
      <TheOffice />
      <Location />
      <CTA />
      <Footer />
    </main>
  )
}

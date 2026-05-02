
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Whychoose from '../components/Whychoose'
// import Proven from '../components/Proven'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import Blog from '../components/Blog'
import CTA from '../components/CTA'
import Clientslogo from '../components/Clientslogo'
import FAQ from '../components/FAQ'
import Howwework from '../components/How-we-work'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Whychoose />
      {/* <Proven /> */}
      <Howwework/>
      <Pricing />
      <Testimonials />
      <CTA />
      <Blog />
      <Clientslogo />
      <FAQ />
    </main>
  )
}

import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/sections/Hero/Hero'
import Services from '@/sections/Services/Services'
import WhyChooseUs from '@/sections/WhyChooseUs/WhyChooseUs'
import About from '@/sections/About/About'
import Testimonials from '@/sections/Testimonials/Testimonials'
import Contact from '@/sections/Contact/Contact'
import Footer from '@/sections/Footer/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

import EmergencyBar from './components/EmergencyBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Promo from './components/Promo'
import Reviews from './components/Reviews'
import ServiceArea from './components/ServiceArea'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas font-sans text-ink">
      <EmergencyBar />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Promo />
        <Reviews />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

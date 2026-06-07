import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { Training } from '@/components/Training'
import { Reviews } from '@/components/Reviews'
import { Contacts } from '@/components/Contacts'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-plum-dark">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Training />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}

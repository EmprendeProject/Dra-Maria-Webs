import { useEffect } from 'react'
import { UrgencyBar } from './components/UrgencyBar'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { iniciarMedicion } from './lib/medicion'
import { Doctor } from './sections/Doctor'
import { Footer } from './sections/Footer'
import { ForYou } from './sections/ForYou'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Includes } from './sections/Includes'
import { Investment } from './sections/Investment'
import { Program } from './sections/Program'

export default function App() {
  useEffect(() => iniciarMedicion(), [])

  return (
    <>
      <UrgencyBar />
      <Header />
      <main>
        <Hero />
        <ForYou />
        <Doctor />
        <Program />
        <Includes />
        <Investment />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

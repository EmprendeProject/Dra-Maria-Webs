import { useEffect } from 'react'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { iniciarMedicion } from './lib/medicion'
import { Closing } from './sections/Closing'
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
      <Header />
      <main>
        <Hero />
        <ForYou />
        <Doctor />
        <Program />
        <Includes />
        <Investment />
        <Closing />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

import { useEffect } from 'react'
import { iniciarMedicion } from '../lib/medicion'
import { Closing } from './sections/Closing'
import { DayOne } from './sections/DayOne'
import { DayTwo } from './sections/DayTwo'
import { Doctor } from './sections/Doctor'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Includes } from './sections/Includes'
import { Investment } from './sections/Investment'

export default function App() {
  useEffect(() => iniciarMedicion(), [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Doctor />
        <DayOne />
        <DayTwo />
        <Includes />
        <Investment />
        <Closing />
      </main>
    </>
  )
}

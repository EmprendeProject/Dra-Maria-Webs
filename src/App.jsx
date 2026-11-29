import { Closing } from './sections/Closing'
import { DayOne } from './sections/DayOne'
import { DayTwo } from './sections/DayTwo'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Includes } from './sections/Includes'
import { Investment } from './sections/Investment'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DayOne />
        <DayTwo />
        <Includes />
        <Investment />
        <Closing />
      </main>
    </>
  )
}

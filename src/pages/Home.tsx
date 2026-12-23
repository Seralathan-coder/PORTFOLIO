import { PageTransition } from '../components/PageTransition'
import { Hero } from '../components/Hero'

export function Home() {
  return (
    <PageTransition>
      <Hero />
    </PageTransition>
  )
}

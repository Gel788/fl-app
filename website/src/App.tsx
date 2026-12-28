import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TechMarquee } from './components/TechMarquee'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Cases } from './components/Cases'
import { Reviews } from './components/Reviews'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'
import { ScrollSection } from './components/ScrollSection'
import { SplashScreen } from './components/SplashScreen'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <SplashScreen />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[200] -translate-y-16 border border-copper bg-copper px-4 py-2 text-xs font-medium uppercase tracking-wider text-fg transition focus:translate-y-0 focus:outline-none"
      >
        К контенту
      </a>
      <div className="noise-overlay" aria-hidden />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <ScrollSection>
          <TechMarquee />
        </ScrollSection>
        <ScrollSection>
          <Services />
        </ScrollSection>
        <ScrollSection>
          <Process />
        </ScrollSection>
        <ScrollSection>
          <Cases />
        </ScrollSection>
        <ScrollSection>
          <Reviews />
        </ScrollSection>
        <ScrollSection>
          <Faq />
        </ScrollSection>
        <ScrollSection>
          <Contact />
        </ScrollSection>
      </main>
      <ScrollSection className="block">
        <Footer />
      </ScrollSection>
    </div>
  )
}

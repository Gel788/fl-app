import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ClientMarquee } from './components/ClientMarquee'
import { Cursor } from './components/Cursor'
import { SmoothScroll } from './components/SmoothScroll'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Cases } from './components/Cases'
import { Reviews } from './components/Reviews'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'
import { SplashScreen } from './components/SplashScreen'
import { SceneRoot } from './components/SceneRoot'
import { SceneScrim } from './components/SceneScrim'
import { GiantMarquee } from './components/GiantMarquee'
import { Aurora } from './components/Aurora'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <SceneRoot />
      <SceneScrim />
      <Aurora />
      <SmoothScroll />
      <Cursor />
      <SplashScreen />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[200] -translate-y-16 rounded-full bg-[#ff4d1a] px-4 py-2 text-xs font-medium text-[#140806] transition focus:translate-y-0 focus:outline-none"
      >
        К контенту
      </a>
      <div className="noise-overlay" aria-hidden />
      <ScrollProgress />
      <Header />
      <main id="main" className="relative z-10">
        <Hero />
        <GiantMarquee text="GA-DEV  ВЕБ  IOS  ANDROID  CRM" />
        <ClientMarquee />
        <Services />
        <GiantMarquee text="АРХИТЕКТУРА  СКОРОСТЬ  ИНТЕРФЕЙС" />
        <Process />
        <Cases />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

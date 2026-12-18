import { LazyMotion, MotionConfig, domAnimation } from "framer-motion"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Work from "./components/Work"
import Services from "./components/Services"
import Background from "./components/Background"
import Faq from "./components/Faq"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    // LazyMotion + the `m` component keeps Motion's footprint small.
    // reducedMotion="user" switches off movement for visitors who ask for it.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">
          <Hero />
          <Work />
          <Services />
          <Background />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}

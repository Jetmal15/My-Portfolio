import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import About from './components/sections/About.jsx'
import CareerObjective from './components/sections/CareerObjective.jsx'
import CaseStudy from './components/sections/CaseStudy.jsx'
import Contact from './components/sections/Contact.jsx'
import Education from './components/sections/Education.jsx'
import Experience from './components/sections/Experience.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Resume from './components/sections/Resume.jsx'
import Skills from './components/sections/Skills.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <CareerObjective />
        <Skills />
        <Projects />
        <CaseStudy />
        <Experience />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

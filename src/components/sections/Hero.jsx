
import { ArrowDown, Code, Download, Link2 } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { profile } from '../../data/portfolio.js'
import profileImage from '../../assets/profile.jpg'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative">
        <p className="hero-in text-mist">{profile.education}</p>

        <h1 className="hero-in-2 mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
          {profile.name}
        </h1>

        <p className="hero-in-2 mt-3 text-xl text-accent sm:text-2xl">
          {profile.headline}
        </p>

        <p className="hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          {profile.intro}
        </p>

        <div className="hero-in-3 mt-8 flex flex-wrap gap-3">
          <Button href="#projects" icon={ArrowDown}>
            View projects
          </Button>

          <Button href={profile.cv} variant="ghost" icon={Download} download>
            Download CV
          </Button>

          <Button href={profile.github} variant="ghost" icon={Code}>
            GitHub
          </Button>

          <Button href={profile.linkedin} variant="ghost" icon={Link2}>
            LinkedIn
          </Button>
        </div>
      </div>

      <div className="hero-in-3 mx-auto">
        <img
          src={profileImage}
          alt="Jetmal Singh"
          className="h-56 w-56 rounded-3xl object-cover shadow-xl sm:h-72 sm:w-72"
        />
      </div>
    </section>
  )
}

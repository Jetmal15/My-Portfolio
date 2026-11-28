import { ArrowDown, Download, Mail, MapPin } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { GithubIcon, LinkedinIcon } from '../ui/Icons.jsx'
import { profile } from '../../data/portfolio.js'

const social = 'grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-white'
const chip = 'glass absolute rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-100 shadow-lg shadow-black/30'

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Background: grid + slow drifting glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="blob-a absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[110px]" />
        <div className="blob-b absolute -right-20 top-40 h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-14 px-5 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-24">
        <div>
          <p className="hero-in glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-slate-200 sm:text-sm">
            <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-green-400" />
            {profile.status}
          </p>

          <h1 className="mt-7 font-display font-semibold leading-[1.02] tracking-tight">
            <span className="hero-in d1 block text-2xl text-mist sm:text-3xl">Hi, I&rsquo;m</span>
            <span className="hero-in d2 text-gradient mt-1 block text-5xl sm:text-7xl lg:text-[5.5rem]">{profile.name}</span>
          </h1>

          <p className="hero-in d3 mt-5 font-display text-xl text-white sm:text-3xl">{profile.headline}</p>

          <p className="hero-in d3 mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{profile.intro}</p>

          <div className="hero-in d4 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects" icon={ArrowDown} size="lg">Explore My Work</Button>
            <Button href={profile.cv} variant="ghost" icon={Download} size="lg" download>Download Resume</Button>
          </div>

          <div className="hero-in d5 mt-9 flex flex-wrap items-center gap-3">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={social}><GithubIcon size={19} /></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={social}><LinkedinIcon size={19} /></a>}
            {profile.email && <a href={`mailto:${profile.email}`} aria-label="Send an email" className={social}><Mail size={19} aria-hidden="true" /></a>}
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-mist"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
          </div>
        </div>

        {/* Portrait */}
        <div className="hero-in d3 relative mx-auto w-full max-w-[19rem] sm:max-w-sm">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-accent/25 to-violet/25 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] p-[3px]">
            <div aria-hidden="true" className="ring-spin absolute -inset-[60%] bg-[conic-gradient(from_0deg,#6ea8ff,#9a8cff,#0e1426_40%,#6ea8ff_70%,#9a8cff)]" />
            <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-panel">
              <img src={profile.img} alt={`Portrait of ${profile.name}`} width="410" height="404" className="aspect-[4/5] w-full object-cover object-top" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
            </div>
          </div>

          <span aria-hidden="true" className={`${chip} float-a -left-3 top-10 sm:-left-8`}>React</span>
          <span aria-hidden="true" className={`${chip} float-b -right-2 top-1/3 sm:-right-8`}>Python</span>
          <span aria-hidden="true" className={`${chip} float-c -left-2 bottom-14 sm:-left-10`}>Generative AI</span>
        </div>
      </div>
    </section>
  )
}

import { Brain, GraduationCap, Layers, MapPin, Rocket, Server, Sparkles, LayoutDashboard } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { about, profile } from '../../data/portfolio.js'

const focus = [
  { icon: Layers, title: 'Full-stack applications', text: 'From React interfaces to working back ends.' },
  { icon: LayoutDashboard, title: 'React and modern frontend', text: 'Responsive interfaces built with Tailwind CSS.' },
  { icon: Server, title: 'Backend development', text: 'Node.js, Express.js, and Python back ends.' },
  { icon: Brain, title: 'Python and Machine Learning', text: 'Scikit-learn, Pandas, and NumPy.' },
  { icon: Sparkles, title: 'Generative AI and AI Agents', text: 'Adding AI where it saves people real effort.' },
  { icon: Rocket, title: 'Learning by building', text: 'Every project teaches something new.' },
]

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title="Turning problems into working software." />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.map((p, i) => <Reveal as="p" key={p} delay={i * 90}>{p}</Reveal>)}
          </div>

          <Reveal delay={200} className="glass mt-8 space-y-4 rounded-2xl p-5">
            <p className="flex items-start gap-3 text-slate-200"><GraduationCap className="mt-0.5 shrink-0 text-accent" size={20} aria-hidden="true" />{profile.education}</p>
            <p className="flex items-start gap-3 text-slate-200"><MapPin className="mt-0.5 shrink-0 text-accent" size={20} aria-hidden="true" />{profile.location}</p>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {focus.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 70} className="card-hover rounded-2xl border border-line bg-panel/60 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><Icon size={20} aria-hidden="true" /></span>
              <h3 className="mt-4 font-display text-lg font-medium">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

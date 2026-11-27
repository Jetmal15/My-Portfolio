import { ImageOff } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { caseStudy as c } from '../../data/portfolio.js'

const Block = ({ title, children }) => (
  <div>
    <h3 className="text-lg font-medium">{title}</h3>
    <div className="mt-2 text-slate-300">{children}</div>
  </div>
)

export default function CaseStudy() {
  return (
    <Section id="case-study">
      <SectionHeading title={`Case study: ${c.project}`} />
      <div className="grid gap-8 md:grid-cols-2">
        <Block title="Overview"><p>{c.overview}</p></Block>
        <Block title="Problem"><p>{c.problem}</p></Block>
        <Block title="Solution"><p>{c.solution}</p></Block>
        <Block title="Technology stack"><ul className="list-disc space-y-1 pl-5">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul></Block>
        <Block title="Development process"><ul className="list-disc space-y-2 pl-5">{c.process.map((s) => <li key={s}>{s}</li>)}</ul></Block>
        <Block title="Workflow">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            {c.workflow.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="rounded-md border border-line bg-panel px-2.5 py-1">{s}</span>
                {i < c.workflow.length - 1 && <span aria-hidden="true" className="text-mist">/</span>}
              </li>
            ))}
          </ol>
        </Block>
      </div>
      <h3 className="mb-4 mt-12 text-lg font-medium">Challenges and solutions</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {c.challenges.map(([problem, fix]) => (
          <div key={problem} className="rounded-xl border border-line bg-panel/60 p-5">
            <h4 className="font-medium">{problem}</h4>
            <p className="mt-2 text-sm text-slate-300">{fix}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[1, 2].map((n) => (
          <div key={n} className="flex aspect-video items-center justify-center gap-2 rounded-xl border border-dashed border-line text-sm text-mist">
            <ImageOff size={16} aria-hidden="true" /> Screenshot {n} to be added
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-slate-300"><span className="font-medium text-white">Outcome. </span>{c.outcomes}</p>
    </Section>
  )
}

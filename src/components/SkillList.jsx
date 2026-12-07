import { skills } from '../data'
import SectionHeading from './SectionHeading'

export default function SkillList() {
  return (
    <section id="skills" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Tools I work with" title="My technology stack" description="A growing toolkit for building responsive interfaces and application features across the stack." />
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-1 hover:border-lime-300/60 hover:text-lime-200">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
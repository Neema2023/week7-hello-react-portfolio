import { profile } from '../data'
import SectionHeading from './SectionHeading'

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-lime-200/20 bg-gradient-to-br from-slate-800 to-slate-900 p-8 sm:p-12">
        <SectionHeading eyebrow="Let's connect" title="Have a project in mind?" description="I would be happy to connect, exchange ideas, and explore opportunities to build useful digital experiences." />
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-lime-300 px-6 py-3 text-sm font-extrabold text-slate-950 hover:bg-lime-200">Email me</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 px-6 py-3 text-sm font-bold text-white hover:border-lime-300 hover:text-lime-200">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 px-6 py-3 text-sm font-bold text-white hover:border-lime-300 hover:text-lime-200">GitHub ↗</a>
        </div>
        <p className="mt-5 text-xs leading-6 text-slate-500">Replace the example email address in src/data.js with your preferred public contact email before publishing.</p>
      </div>
    </section>
  )
}
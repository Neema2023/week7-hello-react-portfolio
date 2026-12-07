import { profile } from '../data'
import SectionHeading from './SectionHeading'

export default function ProfileAbout() {
  return (
    <section id="about" className="border-y border-white/5 bg-slate-900/60 px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
        <SectionHeading eyebrow="A little about me" title="Building with purpose." />
        <div className="rounded-3xl border border-white/10 bg-slate-800/50 p-7 sm:p-9">
          <p className="text-lg leading-8 text-slate-200">{profile.about}</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-900 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Education</p>
              <p className="mt-2 font-bold text-white">Software Engineering</p>
              <p className="mt-1 text-sm text-slate-400">UNILAK · 2023–2026</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Focus</p>
              <p className="mt-2 font-bold text-white">Full-Stack Development</p>
              <p className="mt-1 text-sm text-slate-400">Frontend + Backend</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
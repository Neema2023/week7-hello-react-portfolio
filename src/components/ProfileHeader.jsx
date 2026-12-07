import { profile } from '../data'

export default function ProfileHeader() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
      <div className="pointer-events-none absolute -right-24 top-4 h-80 w-80 rounded-full bg-lime-300/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime-200/20 bg-lime-200/5 px-4 py-2 text-xs font-semibold tracking-wide text-lime-200">
            <span className="h-2 w-2 rounded-full bg-lime-300" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Hello, I am</p>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-7xl">
            Neema <span className="text-lime-300">Zaninka.</span>
          </h1>
          <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">{profile.role}</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <span aria-hidden="true">⌖</span>{profile.location}
          </p>
          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{profile.introduction}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-lime-300 px-6 py-3 text-sm font-extrabold text-slate-950 transition hover:-translate-y-0.5 hover:bg-lime-200">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="rounded-full border border-slate-600 px-6 py-3 text-sm font-bold text-white transition hover:border-lime-300 hover:text-lime-200">
              Get in touch
            </a>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-sm justify-center lg:justify-end">
          <div className="relative flex aspect-square w-64 items-center justify-center rounded-[2.5rem] border border-lime-200/20 bg-gradient-to-br from-slate-700 to-slate-900 shadow-2xl shadow-black/30 sm:w-80">
            <div className="absolute inset-4 rounded-[2rem] border border-dashed border-slate-500/50" />
            <span className="font-black tracking-tighter text-lime-300" style={{ fontSize: 'clamp(5rem, 15vw, 9rem)' }}>NZ</span>
            <span className="absolute -bottom-5 -right-3 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 text-xs font-bold text-slate-200 shadow-xl">BUILD · LEARN · CREATE</span>
          </div>
        </div>
      </div>
    </section>
  )
}
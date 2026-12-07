import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.</p>
        <a href="#home" className="font-semibold text-slate-400 hover:text-lime-300">Back to top ↑</a>
      </div>
    </footer>
  )
}
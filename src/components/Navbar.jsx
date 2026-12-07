const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

export default function Navbar() {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8" aria-label="Main navigation">
      <a href="#home" className="text-lg font-black tracking-tight text-white">
        neema<span className="text-lime-300">.</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-8">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className="text-xs font-semibold text-slate-300 transition hover:text-lime-300 sm:text-sm">
            {item.label}
          </a>
        ))}
        <a href="#contact" className="rounded-full border border-lime-300/50 px-3 py-2 text-xs font-bold text-lime-200 transition hover:bg-lime-300 hover:text-slate-950 sm:px-4 sm:text-sm">
          Contact
        </a>
      </div>
    </nav>
  )
}
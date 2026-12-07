export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-700/80 bg-slate-800/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-300/50 hover:bg-slate-800 sm:p-7">
      <div className="flex items-start justify-between">
        <span className="text-sm font-black tracking-widest text-lime-300">{project.number}</span>
        <span className="text-xl text-slate-500 transition group-hover:text-lime-300" aria-hidden="true">↗</span>
      </div>
      <p className="mt-9 text-xs font-bold uppercase tracking-wider text-slate-500">{project.category}</p>
      <h3 className="mt-3 text-xl font-extrabold text-white">{project.title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <span key={technology} className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300">{technology}</span>
        ))}
      </div>
      <a href={project.link} target="_blank" rel="noreferrer" className="mt-7 inline-flex w-fit items-center gap-2 border-b border-lime-300/50 pb-1 text-sm font-bold text-lime-200 hover:border-lime-200">
        {project.linkLabel} <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}
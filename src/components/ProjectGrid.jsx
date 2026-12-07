import { projects } from '../data'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'

export default function ProjectGrid() {
  return (
    <section id="projects" className="border-y border-white/5 bg-slate-900/60 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Selected practice work" title="Projects I have built." description="A few projects from my frontend learning and development journey. Open the repositories to explore the code." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </div>
    </section>
  )
}
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/lib/site-config'
import { GithubIcon } from './brand-icons'
import { FlagshipProject } from './flagship-project'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

function ProjectLink({
  href,
  label,
  icon,
  primary,
}: {
  href: string | null
  label: string
  icon: React.ReactNode
  primary?: boolean
}) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors'
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={`${label} coming soon`}
        className={`${base} cursor-not-allowed border border-border text-muted-foreground`}
      >
        {icon}
        {label}
        <span className="text-xs">· soon</span>
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? `${base} bg-foreground text-background hover:bg-foreground/85`
          : `${base} border border-input hover:border-foreground/40 hover:bg-muted`
      }
    >
      {icon}
      {label}
    </a>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1
  return (
    <article className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div
        className={`relative overflow-hidden rounded-xl border border-border bg-card lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
      >
        <Image
          src={project.image || '/placeholder.svg'}
          alt={`Visual preview of ${project.title}`}
          width={1280}
          height={800}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl ring-1 ring-inset ring-transparent transition-colors duration-500 group-hover:ring-primary/60"
        />
      </div>

      <div className={`flex flex-col gap-5 lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Featured project</p>
        <h3 className="font-heading text-3xl font-medium tracking-tight text-balance">{project.title}</h3>
        <p className="leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-accent">
              {t}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          <ProjectLink href={project.githubUrl} label="GitHub" icon={<GithubIcon className="size-4" />} />
          <ProjectLink
            href={project.demoUrl}
            label="Live demo"
            primary
            icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6">
        <SectionHeading
          id="projects-title"
          index="~/projects"
          label="Selected work"
          title="Featured Projects"
          description="Things I've built while learning — from data-backed applications to AI agents and civic tech concepts."
        />
        <Reveal>
          <FlagshipProject />
        </Reveal>
        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <Reveal key={project.title}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

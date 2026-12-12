import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { flagshipProject as p } from '@/lib/site-config'
import { GithubIcon } from './brand-icons'

export function FlagshipProject() {
  return (
    <a
      href={p.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${p.title}: ${p.tagline}. View repository on GitHub (opens in a new tab)`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 font-mono text-xs font-medium tracking-widest text-primary-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary-foreground" />
          FLAGSHIP PROJECT
        </span>
        <span className="hidden items-center gap-2 font-mono text-xs text-muted-foreground sm:inline-flex">
          <GithubIcon className="size-3.5" />
          {p.repoSlug}
        </span>
      </div>

      <div className="relative overflow-hidden border-b border-border bg-background">
        <Image
          src={p.image || '/placeholder.svg'}
          alt={`Preview of the ${p.title} chat interface guiding a user through Windows settings`}
          width={1600}
          height={900}
          priority={false}
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{p.tagline}</p>
          <h3 className="font-heading text-5xl font-medium tracking-tighter md:text-7xl">{p.title}</h3>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{p.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {p.tech.map((t) => (
              <li key={t} className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-accent">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <ul className="flex flex-col border-t border-border" aria-label="Key features">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 border-b border-border py-3 text-sm leading-relaxed">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <GithubIcon className="size-4" />
            View Repository
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  )
}

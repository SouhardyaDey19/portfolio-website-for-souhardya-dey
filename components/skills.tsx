import {
  Binary,
  Braces,
  Brain,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Palette,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { skillGroups, type SkillIcon } from '@/lib/site-config'
import { GithubIcon } from './brand-icons'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const icons: Record<SkillIcon, LucideIcon | typeof GithubIcon> = {
  python: Terminal,
  c: Binary,
  cpp: Cpu,
  html: FileCode,
  css: Palette,
  js: Braces,
  ml: Brain,
  ai: Sparkles,
  git: GitBranch,
  github: GithubIcon,
  sqlite: Database,
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <SectionHeading
          id="skills-title"
          index="~/skills"
          label="Toolkit"
          title="Technical Skills"
          description="The languages, fields and tools I use to learn, build and experiment."
        />

        <div className="flex flex-col gap-14">
          {skillGroups.map((group, gi) => (
            <div key={group.label} className="grid gap-6 lg:grid-cols-[200px_1fr] lg:gap-12">
              <Reveal delay={gi * 0.05}>
                <h3 className="font-heading text-xl font-medium">{group.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{group.caption}</p>
              </Reveal>
              <div className="overflow-hidden rounded-xl border border-border">
              <ul className="-mr-px -mb-px grid grid-cols-2 sm:grid-cols-3">
                {group.skills.map((skill, si) => {
                  const Icon = icons[skill.icon]
                  return (
                    <li key={skill.name} className="border-r border-b border-border">
                      <Reveal delay={si * 0.04} className="h-full">
                        <div className="group flex h-full items-center gap-3 px-5 py-6 transition-colors hover:bg-card">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 group-hover:-rotate-6 group-hover:border-primary group-hover:text-primary">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-medium md:text-base">{skill.name}</span>
                        </div>
                      </Reveal>
                    </li>
                  )
                })}
              </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

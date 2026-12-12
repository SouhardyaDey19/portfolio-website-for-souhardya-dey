import { ArrowUpRight } from 'lucide-react'
import { achievements } from '@/lib/site-config'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <SectionHeading
          id="achievements-title"
          index="~/achievements"
          label="Milestones"
          title="Achievements & Certifications"
          description="Certifications, hackathons, workshops and events — a growing record of what I've learned along the way."
        />

        <ul className="flex flex-col border-t border-border">
          {achievements.map((group, i) => (
            <li key={group.category} className="border-b border-border">
              <Reveal delay={i * 0.04} className="grid gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-12">
                <h3 className="font-heading text-lg font-medium">{group.category}</h3>
                {group.items.length === 0 ? (
                  <p className="text-sm text-muted-foreground md:text-right">Updates coming soon</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {group.items.map((item) => (
                      <li key={item.title} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium hover:text-accent"
                          >
                            {item.title}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-medium">{item.title}</span>
                        )}
                        <span className="text-sm text-muted-foreground">
                          {[item.issuer, item.date].filter(Boolean).join(' · ')}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

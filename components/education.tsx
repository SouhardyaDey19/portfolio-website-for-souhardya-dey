import { GraduationCap } from 'lucide-react'
import { education } from '@/lib/site-config'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <SectionHeading id="education-title" index="~/education" label="Academics" title="Education" />

        <ol className="relative flex flex-col gap-12 border-l border-border pl-8 md:ml-[200px] md:pl-12">
          {education.map((item) => (
            <li key={item.degree + item.institution} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1 -left-[49px] flex size-8 items-center justify-center rounded-full border border-primary bg-background text-primary md:-left-[65px]"
              >
                <GraduationCap className="size-4" />
              </span>
              <Reveal className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                    {item.status}
                  </p>
                  <h3 className="font-heading text-2xl font-medium tracking-tight text-balance md:text-3xl">
                    B.Tech in {item.field}
                  </h3>
                  <p className="text-lg text-muted-foreground">{item.institution}</p>
                </div>
                <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                  {[
                    ['University', item.institution],
                    ['Degree', item.degree],
                    ['Specialization', item.specialization],
                  ].map(([term, value]) => (
                    <div key={term} className="flex flex-col gap-1 bg-background p-5">
                      <dt className="text-xs uppercase tracking-widest text-muted-foreground">{term}</dt>
                      <dd className="text-sm font-medium leading-relaxed">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

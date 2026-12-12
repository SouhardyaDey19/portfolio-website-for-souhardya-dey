import { Reveal } from './reveal'

export function SectionHeading({
  index,
  label,
  title,
  description,
  id,
}: {
  index: string
  label: string
  title: string
  description?: string
  id: string
}) {
  return (
    <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span aria-hidden="true">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
          {label}
        </p>
        <h2 id={id} className="font-heading text-4xl font-medium tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">{description}</p>
      ) : null}
    </Reveal>
  )
}

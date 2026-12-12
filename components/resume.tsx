import { Download, ExternalLink, FileText } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const highlights = [
  ['Education', 'B.Tech CSE (AI & ML), Brainware University (2024–2028) · CGPA 8.02/10'],
  ['Core Stack', 'Python, Java, C++, SQL, FastAPI, PostgreSQL, pgvector, Docker'],
  ['Focus Areas', 'Generative AI, AI Agents, LLMs, NLP, Vector Search, Backend'],
  ['Highlight', 'Winner of HackAgents BIU 2026 (VooDo Autonomous AI Support Agent)'],
] as const

export function Resume() {
  if (!siteConfig.resumeUrl) return null

  return (
    <section id="resume" aria-labelledby="resume-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <SectionHeading
          id="resume-title"
          index="~/resume"
          label="Curriculum Vitae"
          title="Resume"
          description="Download a copy of my latest resume or open it directly in your browser."
        />

        <Reveal>
          <div className="flex flex-col gap-8 rounded-xl border border-border bg-card p-6 md:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                  <FileText className="size-6" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-xl font-medium tracking-tight md:text-2xl">
                    {siteConfig.name} — Resume
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    PDF Document · 1 Page · Souhardya_Dey_Resume.pdf
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.resumeUrl}
                  download="Souhardya_Dey_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-input px-5 py-3 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-muted"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  View PDF
                </a>
              </div>
            </div>

            <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map(([term, value]) => (
                <div key={term} className="flex flex-col gap-1.5 bg-background p-5">
                  <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{term}</dt>
                  <dd className="text-sm leading-relaxed text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

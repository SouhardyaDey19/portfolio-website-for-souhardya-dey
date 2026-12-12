import { Reveal } from './reveal'
import { NeuralVisual } from './neural-visual'

const focus = ['Artificial Intelligence', 'Machine Learning', 'Software Development', 'Emerging Tech']

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-8">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
              ~/about
              <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="about-title" className="font-heading text-4xl font-medium tracking-tight text-balance md:text-5xl">
              A Little About Me
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              {"I'm "}
              <span className="text-foreground">Souhardya</span>
              {
                ', a Computer Science and Engineering student specializing in AI and ML. I enjoy exploring emerging technologies, developing software applications and experimenting with artificial intelligence. My goal is to transform innovative ideas into practical solutions.'
              }
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="flex flex-wrap gap-2" aria-label="Areas of interest">
              {focus.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <NeuralVisual />
        </Reveal>
      </div>
    </section>
  )
}

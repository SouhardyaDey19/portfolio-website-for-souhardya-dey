import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  return (
    <a
      href="#home"
      className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      Back to top
    </a>
  )
}

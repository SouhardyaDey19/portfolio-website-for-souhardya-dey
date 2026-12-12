'use client'

import { useActionState } from 'react'
import { ArrowUpRight, Loader2, Mail, Send } from 'lucide-react'
import { sendContactMessage, type ContactState } from '@/app/actions/contact'
import { githubProfileUrl, siteConfig } from '@/lib/site-config'
import { GithubIcon, LinkedinIcon, LinktreeIcon } from './brand-icons'
import { Reveal } from './reveal'

const initialState: ContactState = { status: 'idle' }

const inputClass =
  'w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30 aria-[invalid=true]:border-destructive'

export function Contact() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)

  const channels = [
    { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: <Mail className="size-4" aria-hidden="true" /> },
    { label: 'LinkedIn', value: siteConfig.linkedinUrl ? 'in/souhardya-dey' : 'Coming soon', href: siteConfig.linkedinUrl, icon: <LinkedinIcon className="size-4" /> },
    { label: 'GitHub', value: githubProfileUrl ? `@${siteConfig.githubUsername}` : 'Coming soon', href: githubProfileUrl, icon: <GithubIcon className="size-4" /> },
    { label: 'Linktree', value: siteConfig.linktreeUrl ? 'linktr.ee/Maharaj006' : 'Coming soon', href: siteConfig.linktreeUrl, icon: <LinktreeIcon className="size-4" /> },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
              ~/contact
              <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="font-heading text-4xl font-medium tracking-tight text-balance md:text-6xl">
              {"Let's Build Something Amazing"}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
              {"Whether it's an internship, a collaboration or just a conversation about AI — my inbox is open."}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="flex flex-col border-t border-border">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-border">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={c.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      aria-label={c.href.startsWith('mailto:') ? undefined : `${c.label}: ${c.value} (opens in a new tab)`}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-muted/40"
                    >
                      <span className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                        {c.icon}
                        {c.label}
                      </span>
                      <span className="flex items-center gap-2 text-sm font-medium group-hover:text-accent">
                        {c.value}
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-4 text-muted-foreground">
                      <span className="flex items-center gap-3 text-sm">
                        {c.icon}
                        {c.label}
                      </span>
                      <span className="text-sm">{c.value}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form action={formAction} noValidate className="flex flex-col gap-5 rounded-xl border border-border bg-card/50 p-6 md:p-8">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <Field id="name" label="Name" error={state.errors?.name}>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                defaultValue={state.values?.name}
                placeholder="Your name"
                aria-invalid={state.errors?.name ? true : undefined}
                aria-describedby={state.errors?.name ? 'name-error' : undefined}
                className={inputClass}
              />
            </Field>
            <Field id="email" label="Email" error={state.errors?.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                defaultValue={state.values?.email}
                placeholder="you@example.com"
                aria-invalid={state.errors?.email ? true : undefined}
                aria-describedby={state.errors?.email ? 'email-error' : undefined}
                className={inputClass}
              />
            </Field>
            <Field id="message" label="Message" error={state.errors?.message}>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                maxLength={5000}
                defaultValue={state.values?.message}
                placeholder="Tell me about your idea or opportunity…"
                aria-invalid={state.errors?.message ? true : undefined}
                aria-describedby={state.errors?.message ? 'message-error' : undefined}
                className={`${inputClass} resize-y`}
              />
            </Field>

            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
              {pending ? 'Sending…' : 'Send Message'}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={
                state.status === 'success'
                  ? 'text-sm text-accent'
                  : state.status === 'idle'
                    ? 'sr-only'
                    : 'text-sm text-muted-foreground'
              }
            >
              {state.message}
              {state.status === 'unconfigured' ? (
                <>
                  {' '}
                  You can reach me directly at{' '}
                  <a href={`mailto:${siteConfig.email}`} className="text-foreground underline underline-offset-4">
                    {siteConfig.email}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

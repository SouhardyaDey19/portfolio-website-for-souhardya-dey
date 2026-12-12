'use client'

import { motion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { SocialLinks } from './social-links'
import { TypingText } from './typing-text'

const floatingTokens = [
  { text: 'import torch', className: 'left-[4%] top-[22%]', delay: 0 },
  { text: 'model.fit(X_train, y_train)', className: 'right-[5%] top-[18%]', delay: 1.2 },
  { text: 'softmax(logits)', className: 'right-[38%] bottom-[8%]', delay: 0.6 },
  { text: 'attention(Q, K, V)', className: 'right-[9%] bottom-[30%]', delay: 1.8 },
  { text: 'loss.backward()', className: 'right-[30%] top-[12%]', delay: 2.4 },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-24 pb-16"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-accent/40"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: ['0vh', '100vh'], opacity: [0, 0.8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        {floatingTokens.map((token) => (
          <motion.span
            key={token.text}
            className={`absolute rounded-md border border-border bg-card/80 px-2.5 py-1 font-mono text-xs text-muted-foreground ${token.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 1, delay: 0.8 + token.delay * 0.2 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: token.delay },
            }}
          >
            {token.text}
          </motion.span>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <p className="font-mono text-xs tracking-widest text-muted-foreground">
            {"HELLO, I'M SOUHARDYA DEY"}
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Open to Internship Opportunities
          </p>
        </motion.div>

        <h1
          id="hero-title"
          className="font-heading text-5xl font-medium leading-[0.95] tracking-tighter text-balance sm:text-7xl lg:text-8xl xl:text-[7.5rem]"
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            Building{' '}
            <span className="relative inline-block">
              Intelligence.
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-1.5 w-full origin-left rounded-full bg-primary md:h-2"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.8, ease }}
              />
            </span>
          </motion.span>
          <motion.span
            className="block text-muted-foreground"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
          >
            Creating Impact.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease }}
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex max-w-xl flex-col gap-5">
            <p className="text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
              {
                "I'm a Computer Science student specializing in Artificial Intelligence and Machine Learning, passionate about building intelligent systems and solving real-world problems through technology."
              }
            </p>
            <p className="text-sm md:text-base">
              <TypingText words={siteConfig.typingRoles} />
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-widest text-muted-foreground">FIND ME ON</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <SocialLinks />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowDownRight
                className="size-4 transition-transform group-hover:rotate-[-45deg]"
                aria-hidden="true"
              />
            </a>
            {siteConfig.resumeUrl ? (
              <a
                href={siteConfig.resumeUrl}
                download="Souhardya_Dey_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-input px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-muted"
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

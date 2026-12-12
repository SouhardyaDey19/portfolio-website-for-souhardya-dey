'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function TypingText({ words }: { words: string[] }) {
  const reduceMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]

    if (reduceMotion) {
      const id = setTimeout(() => setWordIndex((i) => (i + 1) % words.length), 2500)
      return () => clearTimeout(id)
    }

    let delay = deleting ? 40 : 85
    if (!deleting && text === word) delay = 1600
    if (deleting && text === '') delay = 300

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(id)
  }, [text, deleting, wordIndex, words, reduceMotion])

  const shown = reduceMotion ? words[wordIndex] : text

  return (
    <span className="font-mono">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        <span className="text-muted-foreground">{'role = '}</span>
        <span className="text-accent">{`"${shown}`}</span>
        <span className="ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.2em] bg-accent animate-blink" />
        <span className="text-accent">{'"'}</span>
      </span>
    </span>
  )
}

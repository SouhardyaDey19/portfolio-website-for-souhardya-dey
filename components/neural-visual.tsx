'use client'

import { motion } from 'framer-motion'

const W = 480
const H = 360
const layers = [3, 5, 5, 2]
const inputs = ['curiosity', 'code', 'data']
const outputs = ['ideas', 'solutions']

const nodes = layers.map((count, li) => {
  const x = 90 + (li * (W - 180)) / (layers.length - 1)
  return Array.from({ length: count }, (_, ni) => ({
    x,
    y: H / 2 + (ni - (count - 1) / 2) * 58,
  }))
})

const edges = nodes.slice(0, -1).flatMap((layer, li) =>
  layer.flatMap((a, ai) => nodes[li + 1].map((b, bi) => ({ a, b, key: `${li}-${ai}-${bi}` }))),
)

const pulses = [edges[1], edges[7], edges[14], edges[20], edges[31], edges[38], edges[44]].filter(Boolean)

export function NeuralVisual() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        </div>
        <span className="font-mono text-xs text-muted-foreground">souhardya.model</span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Illustration of a neural network that turns curiosity, code and data into ideas and solutions"
      >
        {edges.map(({ a, b, key }) => (
          <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--foreground)" strokeOpacity={0.08} />
        ))}
        {pulses.map(({ a, b, key }, i) => (
          <motion.circle
            key={`p-${key}`}
            r={3}
            fill="var(--accent)"
            initial={{ cx: a.x, cy: a.y, opacity: 0 }}
            animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.45, repeatDelay: 1.2, ease: 'easeInOut' }}
          />
        ))}
        {nodes.map((layer, li) =>
          layer.map((n, ni) => {
            const isEdge = li === 0 || li === layers.length - 1
            return (
              <circle
                key={`${li}-${ni}`}
                cx={n.x}
                cy={n.y}
                r={isEdge ? 7 : 5}
                fill={li === layers.length - 1 ? 'var(--primary)' : 'var(--card)'}
                stroke={li === layers.length - 1 ? 'var(--primary)' : 'var(--muted-foreground)'}
                strokeOpacity={li === layers.length - 1 ? 1 : 0.6}
                strokeWidth={1.5}
              />
            )
          }),
        )}
        {nodes[0].map((n, i) => (
          <text
            key={inputs[i]}
            x={n.x - 16}
            y={n.y + 4}
            textAnchor="end"
            className="fill-muted-foreground font-mono"
            fontSize={12}
          >
            {inputs[i]}
          </text>
        ))}
        {nodes[layers.length - 1].map((n, i) => (
          <text key={outputs[i]} x={n.x + 16} y={n.y + 4} className="fill-foreground font-mono" fontSize={12}>
            {outputs[i]}
          </text>
        ))}
      </svg>
      <figcaption className="border-t border-border px-4 py-3 font-mono text-xs text-muted-foreground">
        {'> forward(curiosity, code, data) '}
        <span className="text-accent">{'→ ideas, solutions'}</span>
      </figcaption>
    </figure>
  )
}

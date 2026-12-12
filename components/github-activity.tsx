import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import { githubProfileUrl, siteConfig } from '@/lib/site-config'
import { GithubIcon } from './brand-icons'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type GithubUser = { public_repos: number; followers: number; following: number; avatar_url: string; login: string }
type GithubRepo = {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
}

async function fetchGithub(username: string) {
  const headers = { Accept: 'application/vnd.github+json' }
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ])
    if (!userRes.ok || !reposRes.ok) return null
    const user = (await userRes.json()) as GithubUser
    const repos = ((await reposRes.json()) as GithubRepo[]).filter((r) => !r.fork).slice(0, 4)
    return { user, repos }
  } catch {
    return null
  }
}

export async function GithubActivity() {
  const username = siteConfig.githubUsername.trim()
  const data = username ? await fetchGithub(username) : null

  return (
    <section id="github" aria-labelledby="github-title" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <SectionHeading
          id="github-title"
          index="~/github"
          label="Open source"
          title="GitHub Activity"
          description="Where my code lives — contributions, repositories and experiments in progress."
        />

        {!username ? (
          <Reveal>
            <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-input p-8 md:p-12">
              <GithubIcon className="size-8 text-muted-foreground" />
              <p className="font-heading text-xl font-medium">GitHub profile coming soon</p>
              <p className="max-w-lg leading-relaxed text-muted-foreground">
                Contribution history and public repositories will appear here once the profile is linked.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={githubProfileUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 font-heading text-lg font-medium hover:text-accent"
                  >
                    <GithubIcon className="size-5" />@{username}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  {data ? (
                    <dl className="flex gap-8 text-sm">
                      {[
                        ['Repositories', data.user.public_repos],
                        ['Followers', data.user.followers],
                        ['Following', data.user.following],
                      ].map(([k, v]) => (
                        <div key={k} className="flex flex-col">
                          <dt className="text-xs text-muted-foreground">{k}</dt>
                          <dd className="font-heading text-xl font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
                <div className="overflow-x-auto">
                  {/* Third-party SVG chart of public contributions; rendered as an image to avoid client JS. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://ghchart.rshah.org/8B5CF6/${encodeURIComponent(username)}`}
                    alt={`GitHub contribution graph for ${username}`}
                    className="min-w-[680px] w-full"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>

            {data && data.repos.length > 0 ? (
              <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
                {data.repos.map((repo) => (
                  <li key={repo.id} className="bg-background">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-card"
                    >
                      <span className="flex items-center justify-between gap-4">
                        <span className="font-mono text-sm font-medium group-hover:text-accent">{repo.name}</span>
                        <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {repo.description ?? 'No description provided.'}
                      </span>
                      <span className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                        {repo.language ? <span>{repo.language}</span> : null}
                        <span className="inline-flex items-center gap-1">
                          <Star className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">Stars:</span>
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">Forks:</span>
                          {repo.forks_count}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}

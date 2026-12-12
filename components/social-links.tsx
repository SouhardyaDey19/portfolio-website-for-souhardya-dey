import { githubProfileUrl, siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { GithubIcon, LinkedinIcon, LinktreeIcon } from './brand-icons'

export const socialLinks = [
  { label: 'GitHub', href: githubProfileUrl, Icon: GithubIcon },
  { label: 'LinkedIn', href: siteConfig.linkedinUrl, Icon: LinkedinIcon },
  { label: 'Linktree', href: siteConfig.linktreeUrl, Icon: LinktreeIcon },
].filter((s): s is { label: string; href: string; Icon: typeof GithubIcon } => Boolean(s.href))

export function SocialLinks({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md'
  className?: string
}) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.name} on ${label} (opens in a new tab)`}
            title={label}
            className={cn(
              'inline-flex items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/40 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              size === 'sm' ? 'size-9' : 'size-10',
            )}
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

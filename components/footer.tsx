import { siteConfig } from '@/lib/site-config'
import { BackToTop } from './back-to-top'
import { SocialLinks } from './social-links'

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <p className="font-heading text-sm font-medium">
            {siteConfig.name} <span className="text-muted-foreground">— {siteConfig.title}</span>
          </p>
          <p className="text-xs text-muted-foreground">© 2026 {siteConfig.name}. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-2">
          <SocialLinks />
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}

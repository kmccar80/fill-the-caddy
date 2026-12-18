import { ResourceFinder } from '@/components/resource-finder'
import { SiteHeader } from '@/components/site-header'
import { SupportInfo } from '@/components/support-info'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <ResourceFinder />
        <SupportInfo />
      </main>
      <footer className="wrap">
        <span className="footer-brand">
          fill the caddy<sup className="trademark">™</sup>
        </span>
        <span>Independent community essentials guide</span>
      </footer>
    </>
  )
}

import { AboutSection } from '@/components/portfolio/about'
import { AmbientLayer } from '@/components/portfolio/ambient'
import { BootProvider } from '@/components/portfolio/boot'
import { ContactSection } from '@/components/portfolio/contact'
import { SiteFooter } from '@/components/portfolio/footer'
import { HeroSection } from '@/components/portfolio/hero'
import { JourneySection } from '@/components/portfolio/journey'
import { BootLoader } from '@/components/portfolio/loader'
import SiteNav from '@/components/portfolio/nav'
import { ToolkitSection } from '@/components/portfolio/toolkit'
import { WorkSection } from '@/components/portfolio/work'

export default function Page() {
  return (
    <BootProvider>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <BootLoader />
      <AmbientLayer />
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ToolkitSection />
        <JourneySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </BootProvider>
  )
}

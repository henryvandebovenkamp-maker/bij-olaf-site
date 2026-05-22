import { Hero } from '@/components/sections/Hero'
import { Introductie } from '@/components/sections/Introductie'
import { MassageCards } from '@/components/sections/MassageCards'
import { SfeerBlok } from '@/components/sections/SfeerBlok'
import { OverOlafSection } from '@/components/sections/OverOlafSection'
import { ContactCTA } from '@/components/sections/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introductie />
      <MassageCards />
      <SfeerBlok />
      <OverOlafSection />
      <ContactCTA />
    </>
  )
}

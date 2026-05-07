import Hero from '@/components/Hero'
import QuickInfo from '@/components/QuickInfo'
import SobreElParque from '@/components/SobreElParque'
import ArroyoSection from '@/components/ArroyoSection'
import Galeria from '@/components/Galeria'
import VisitaResponsable from '@/components/VisitaResponsable'
import ActividadesGrid from '@/components/ActividadesGrid'
import VoluntariadoSection from '@/components/VoluntariadoSection'
import Novedades from '@/components/Novedades'
import Testimonios from '@/components/Testimonios'
import SobreJunta from '@/components/SobreJunta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickInfo />
      <SobreElParque />
      <ArroyoSection />
      <Galeria />
      <VisitaResponsable />
      <ActividadesGrid />
      <VoluntariadoSection />
      <Novedades />
      <Testimonios />
      <SobreJunta />
    </>
  )
}

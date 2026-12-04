import {
  Header,
  Highlights,
  Appointment,
  CTA,
  Footer,
} from "@/components/landing";
import { LensHero } from "@/components/landing/LensHero";
import { ServicesEditorial } from "@/components/landing/ServicesEditorial";
import { TechnologyGallery } from "@/components/landing/TechnologyGallery";
import { OpticaStrip } from "@/components/landing/OpticaStrip";
import { DoctorStory } from "@/components/landing/DoctorStory";
import { Patients } from "@/components/landing/Patients";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LensHero />
        <ServicesEditorial />
        <TechnologyGallery />
        <OpticaStrip />
        <DoctorStory />
        <Patients />
        <Highlights />
        <Appointment />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

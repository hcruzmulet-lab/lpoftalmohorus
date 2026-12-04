import {
  Header,
  Highlights,
  Specialist,
  Appointment,
  Testimonials,
  CTA,
  Footer,
} from "@/components/landing";
import { LensHero } from "@/components/landing/LensHero";
import { ServicesEditorial } from "@/components/landing/ServicesEditorial";
import { TechnologyGallery } from "@/components/landing/TechnologyGallery";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LensHero />
        <ServicesEditorial />
        <TechnologyGallery />
        <Highlights />
        <Specialist />
        <Testimonials />
        <Appointment />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

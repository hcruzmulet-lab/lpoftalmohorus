import {
  Header,
  LensHero,
  ServicesEditorial,
  TechnologyGallery,
  OpticaStrip,
  DoctorStory,
  Patients,
  FaqList,
  Appointment,
  Footer,
} from "@/components/landing";
import { surgeryFaqs } from "@/lib/content";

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
        <section id="preguntas" className="bg-white px-4 py-16 md:px-6 md:py-20">
          <FaqList items={surgeryFaqs} title="Preguntas frecuentes" />
        </section>
        <Appointment />
      </main>
      <Footer />
    </>
  );
}

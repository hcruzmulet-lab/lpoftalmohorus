import {
  Header,
  LensHero,
  ServicesEditorial,
  TechnologyGallery,
  OpticaStrip,
  DoctorStory,
  Patients,
  Appointment,
  Footer,
} from "@/components/landing";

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
        <Appointment />
      </main>
      <Footer />
    </>
  );
}

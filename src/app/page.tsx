import {
  Header,
  Highlights,
  Technology,
  Specialist,
  Appointment,
  Testimonials,
  CTA,
  Footer,
} from "@/components/landing";
import { LensHero } from "@/components/landing/LensHero";
import { ServicesEditorial } from "@/components/landing/ServicesEditorial";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LensHero />
        <ServicesEditorial />
        <Highlights />
        <Specialist />
        <Technology />
        <Testimonials />
        <Appointment />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

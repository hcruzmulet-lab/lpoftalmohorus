import {
  Header,
  Services,
  Highlights,
  Technology,
  Specialist,
  Appointment,
  Testimonials,
  CTA,
  Footer,
} from "@/components/landing";
import { LensHero } from "@/components/landing/LensHero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LensHero />
        <Services />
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

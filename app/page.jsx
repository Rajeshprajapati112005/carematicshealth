import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section1 from "@/components/Section1";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section4 from "@/components/Section4";
import Section5 from "@/components/Section5";
import Reviews from "@/components/Reviews";
import Section7 from "@/components/Section7";
import CareMate from "@/components/CareMate";
import Booking from "@/components/Booking";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Reviews />
      <Section7 />
      <CareMate />
      <Booking />
      <Closing />
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}

import CTA from "../components/home/CTA";
import Categories from "../components/home/Categories";
import ClientLogos from "../components/home/ClientLogos";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import Location from "../components/home/Location";
import Process from "../components/home/Process";
import Services from "../components/home/Services";
import Stats from "../components/home/Stats";
import WhyChooseUs from "../components/home/WhyChooseUs";
import TrustStrip from "../components/ui/TrustStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Stats />
      <FeaturedProjects />
      <Categories />
      <ClientLogos />
      <Services />
      <Process />
      <WhyChooseUs />
      <Location />
      <CTA />
    </>
  );
}

import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Stats } from "./sections/Stats";
import { TechMarquee } from "./sections/TechMarquee";
import { Services } from "./sections/Services";
import { Showcase } from "./sections/Showcase";
import { FeatureRows } from "./sections/FeatureRows";
import { Process } from "./sections/Process";
import { CTA } from "./sections/CTA";
import { Footer } from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <TechMarquee />
        <Services />
        <Showcase />
        <FeatureRows />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

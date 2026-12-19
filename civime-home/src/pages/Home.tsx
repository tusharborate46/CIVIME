import { Hero } from "../home/Hero";
import { CatalogStatistics } from "../home/CatalogStatistics";
import { HowItWorks } from "../home/HowItWorks";
import { FeaturedProjects } from "../home/FeaturedProjects";
import { OurEngineers } from "../home/OurEngineers";
import { Process } from "../home/Process";
import { AboutCivime } from "../home/AboutCivime";
import { Benefits } from "../home/Benefits";
import { Testimonials } from "../home/Testimonials";
import { JoinCivime } from "../home/JoinCivime";
import { ContactPreview } from "../home/ContactPreview";

export function Home() {
  return (
    <>
      <Hero />
      <div className="bg-ivory py-9 sm:py-12">
        <HowItWorks />
        <CatalogStatistics />
        <FeaturedProjects />
        <OurEngineers />
        <Process />
        <AboutCivime />
        <Benefits />
        <Testimonials />
        <JoinCivime />
        <ContactPreview />
      </div>
    </>
  );
}

import { findLegacyRecord, getLegacySeo } from "@/data/legacyContent";
import styles from "./home.module.css";
import Hero from "../../components/Hero";
import AboutSection from "../../components/AboutSection";
import Advantages from "../../components/Advantages";
import Partners from "@/components/Partners";
import TestimonialVideos from "@/components/TestimonialVideos";
import WhyChooseUs from "@/components/WhyChooseUs";
import BlogSlider from "@/components/BlogSlider";
import TeamSection from "@/components/TeamSection";
import CompletedProjects from "@/components/CompletedProjects";
import ProductSection from "@/components/ProductSection";
import DirectorMessageH from "@/components/DirectorMsg";
import MissionVision from "@/components/Missionvision";
import SShapeTimeline from "@/components/JourneyTimeline";

export const metadata = getLegacySeo("/");

export default function Home() {
  return (
    <main className={styles.home}>
      {findLegacyRecord("/")?.schema.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }} />
      ))}
      <Hero />
      <AboutSection />
      <ProductSection />
      <DirectorMessageH />
      <Partners />
      <SShapeTimeline />
      <MissionVision />
      <TeamSection />
      <CompletedProjects />
      <Advantages />
      <TestimonialVideos />
      <WhyChooseUs />
      <BlogSlider />
    </main>
  );
}

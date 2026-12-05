import GallerySection from "@/components/homepage/GallerySection";
import HeroSection from "@/components/homepage/HeroSection";
import EventsSection from "@/components/homepage/EventsSection"; 
import NewEventsSection from "@/components/homepage/NewEventsSection";
import ExperienceSection from "@/components/homepage/ExperienceSection";
import HeadlinersSection from "@/components/homepage/HeadlinersSection";
import "@/styles/home.css";
import "@/styles/inner.css";
// import "@/components/homepage/homepage.css";

export default function Home() {
  return (
    <main className="site_main">
      <HeroSection />
      <EventsSection />
      <NewEventsSection />
      <ExperienceSection />
      <HeadlinersSection />
      <GallerySection />
    </main>
  );
}

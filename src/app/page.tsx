import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { VideoGallery } from "@/components/VideoGallery";
import { RecordSection } from "@/components/RecordSection";
import { ClassesSection } from "@/components/ClassesSection";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <Stats />
      <VideoGallery />
      <RecordSection />
      <ClassesSection />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}

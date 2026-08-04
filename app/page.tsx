import { About } from "@/components/sections/about";
import { AppHighlight } from "@/components/sections/app-highlight";
import { Footer } from "@/components/sections/footer";
import { GalleryTestimonials } from "@/components/sections/gallery-testimonials";
import { Hero } from "@/components/sections/hero";
import { JoinForm } from "@/components/sections/join-form";
import { NearbySpots } from "@/components/sections/nearby-spots";
import { Schedule } from "@/components/sections/schedule";
import { SupportedBy } from "@/components/sections/supported-by";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <SupportedBy />
        <About />
        <AppHighlight />
        <NearbySpots />
        <GalleryTestimonials />
        <Schedule />
        <JoinForm />
      </main>
      <Footer />
    </>
  );
}

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/content";
import { getGalleryPhotos } from "@/lib/firestore-data";

const GALLERY_SLOTS = 5;

// Bento layout: first tile spans 2x2, rest are single cells, on a 4-col / 2-row grid.
const TILE_SPAN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

const fallbackGalleryImages = [
  "/images/gallery/g1.jpeg",
  "/images/gallery/g2.jpeg",
  "/images/gallery/g3.jpeg",
  "/images/gallery/g4.jpeg",
  "/images/gallery/g5.jpeg",
];

export async function GalleryTestimonials() {
  const photos = await getGalleryPhotos(GALLERY_SLOTS);
  const galleryImages =
    photos.length >= GALLERY_SLOTS ? photos : fallbackGalleryImages;

  return (
    <Section id="gallery" className="bg-surface">
      <Container className="space-y-20">
        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Galeri"
              title="Cerita dari Setiap Sesi Latihan"
              description="Lihat momen-momen terbaik Vangard, mulai dari latihan rutin, event komunitas, hingga pencapaian setiap anggota."
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:auto-rows-[9rem] sm:gap-4 lg:auto-rows-[11rem]">
            {galleryImages.map((src, i) => (
              <Reveal
                key={src}
                delay={i * 80}
                className={cn(
                  "group relative aspect-square overflow-hidden rounded-2xl bg-surface-variant sm:aspect-auto",
                  TILE_SPAN[i]
                )}
              >
                <Image
                  src={src}
                  alt={`Kegiatan komunitas Vangard ${i + 1}`}
                  fill
                  quality={95}
                  unoptimized={src.startsWith("http")}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Vangard Street Workout
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimoni"
              title="Cerita Mereka yang Bertumbuh Bersama Vangard"
              description="Dengar pengalaman para anggota yang menemukan teman latihan, membangun konsistensi, dan berkembang bersama komunitas."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 120} className="h-full">
              <figure
                className="group relative flex h-full flex-col rounded-2xl border border-surface-variant bg-surface p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                <Quote
                  className="h-8 w-8 text-primary/25 transition-colors group-hover:text-primary/40"
                  fill="currentColor"
                  strokeWidth={0}
                />
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 text-secondary"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-surface-variant pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-vangard-gradient text-sm font-semibold text-on-primary ring-2 ring-primary/20">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{testimonial.name}</p>
                    <p className="text-xs text-muted">{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

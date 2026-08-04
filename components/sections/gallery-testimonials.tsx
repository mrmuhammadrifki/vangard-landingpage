import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Dumbbell, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/content";

const GALLERY_SLOTS = 5;

// Bento layout: first tile spans 2x2, rest are single cells, on a 4-col / 2-row grid.
const TILE_SPAN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

function getGalleryImages() {
  const dir = path.join(process.cwd(), "public", "images", "gallery");
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const images = files
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort()
    .slice(0, GALLERY_SLOTS);

  return Array.from({ length: GALLERY_SLOTS }, (_, i) =>
    images[i] ? `/images/gallery/${images[i]}` : null
  );
}

export function GalleryTestimonials() {
  const galleryImages = getGalleryImages();

  return (
    <Section id="gallery" className="bg-surface">
      <Container className="space-y-20">
        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Galeri"
              title="Momen Latihan Komunitas Vangard"
              description="Sepenggal cerita dari lapangan — latihan bareng, spot favorit, dan energi komunitas Vangard."
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:auto-rows-[9rem] sm:gap-4 lg:auto-rows-[11rem]">
            {galleryImages.map((src, i) =>
              src ? (
                <Reveal
                  key={i}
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
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Vangard Street Workout
                  </span>
                </Reveal>
              ) : (
                <div
                  key={i}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-2xl border border-dashed border-surface-variant bg-vangard-gradient/10 sm:aspect-auto",
                    TILE_SPAN[i]
                  )}
                >
                  <Dumbbell className="h-6 w-6 text-muted" strokeWidth={1.5} />
                </div>
              )
            )}
          </div>
        </div>

        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimoni"
              title="Kata Mereka Tentang Vangard"
              description="Cerita nyata dari anggota yang sudah menjadikan Vangard bagian dari rutinitas mereka."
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

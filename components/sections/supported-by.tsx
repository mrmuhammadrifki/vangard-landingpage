import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const supporters = [
  {
    src: "/images/aksi.png",
    alt: "Asosiasi Kalistenik & Street Workout Indonesia (AKSI)",
    name: "AKSI Indonesia",
  },
  {
    src: "/images/swc.png",
    alt: "Streetworkout Central Java",
    name: "Streetworkout Central Java",
  },
];

export function SupportedBy() {
  return (
    <section className="border-y border-white/10 bg-dark py-10">
      <Reveal>
        <Container className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
            Didukung Oleh
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10">
            {supporters.map((supporter) => (
              <div key={supporter.src} className="flex items-center gap-3">
                <Image
                  src={supporter.src}
                  alt={supporter.alt}
                  width={48}
                  height={48}
                  quality={95}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <span className="text-sm font-medium text-white/70">
                  {supporter.name}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}

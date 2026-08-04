import { Container } from "@/components/ui/container";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StoreBadge } from "@/components/ui/store-badge";
import { appFeatures } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const appScreens = [
  { src: "/images/apps/v2.jpeg", alt: "Dashboard latihan mingguan di aplikasi Vangard" },
  { src: "/images/apps/v3.jpeg", alt: "Daftar panduan gerakan calisthenics di aplikasi Vangard" },
  { src: "/images/apps/v4.jpeg", alt: "Peta spot calisthenics terdekat di aplikasi Vangard" },
  { src: "/images/apps/v8.jpeg", alt: "Grafik progress latihan di aplikasi Vangard" },
];

export function AppHighlight() {
  return (
    <Section id="app" className="overflow-hidden bg-dark text-on-primary">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="min-w-0">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Aplikasi Vangard"
              title="Semua yang Kamu Butuhkan untuk Latihan, Ada di Sini"
              description="Mulai latihan lebih terarah dengan panduan gerakan, temukan spot latihan, pantau perkembanganmu, dan terhubung dengan komunitas dalam satu aplikasi."
              className="mx-0 [&_h2]:text-white [&_p]:text-white/70"
            />
          </Reveal>
          <ul className="mt-8 space-y-6">
            {appFeatures.map((feature, index) => (
              <Reveal
                key={feature.title}
                delay={index * 100}
                as="li"
                className="border-l-2 border-primary pl-4"
              >
                <p className="font-semibold text-white">{feature.title}</p>
                <p className="mt-1 text-sm text-white/60">{feature.description}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={400} className="mt-8 flex flex-wrap gap-4">
            <StoreBadge href={siteConfig.playStoreUrl} store="playstore" />
            {siteConfig.appStoreUrl && (
              <StoreBadge href={siteConfig.appStoreUrl} store="appstore" />
            )}
          </Reveal>
        </div>

        <Reveal delay={150} className="relative min-w-0 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 z-10 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 40%, var(--color-primary), transparent 60%)",
            }}
          />
          <div
            className="relative overflow-hidden py-6"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="flex w-max animate-marquee-x items-end gap-5 motion-reduce:animate-none">
              {[...appScreens, ...appScreens].map((screen, index) => (
                <PhoneFrame
                  key={`${screen.src}-${index}`}
                  src={screen.src}
                  alt={screen.alt}
                  priority={index === 0}
                  className="w-[190px] sm:w-[210px]"
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

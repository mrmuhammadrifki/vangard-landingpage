import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
import { StoreBadge } from "@/components/ui/store-badge";
import { siteConfig } from "@/lib/site-config";
import { getCommunityStats } from "@/lib/firestore-data";

export async function Hero() {
  const stats = await getCommunityStats();

  const statItems = [
    { label: "Anggota Aktif", value: stats.memberCount, suffix: "+" },
    { label: "Spot Latihan", value: stats.spotCount, suffix: "+" },
    { label: "Event Terlaksana", value: stats.eventsHeldCount, suffix: "+" },
  ];

  return (
    <section className="relative overflow-hidden bg-dark text-on-primary">
      <Image
        src="/images/hero.png"
        alt="Anggota Vangard latihan pull-up saat senja"
        fill
        priority
        quality={95}
        sizes="100vw"
        className="object-cover object-[50%_35%] motion-safe:hidden"
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero.png"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[50%_35%] motion-reduce:hidden"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark/70 via-transparent to-transparent" />

      <Container className="relative flex min-h-[92vh] flex-col justify-end gap-10 py-24">
        <div className="flex animate-fade-up items-center gap-3">
          <Image
            src="/images/logo-mark.png"
            alt="Logo Vangard Street Workout"
            width={40}
            height={40}
          />
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
            Vangard Street Workout
          </span>
        </div>

        <div
          className="max-w-2xl animate-fade-up space-y-5"
          style={{ animationDelay: "120ms" }}
        >
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="max-w-xl text-lg text-white/80 sm:text-xl">
            Vangard adalah komunitas calisthenics di {siteConfig.city} untuk
            siapa saja yang ingin mulai, berkembang, dan punya teman latihan.
            Temukan spot terbaik, ikuti latihan rutin, dan rasakan serunya
            street workout bersama komunitas.
          </p>
        </div>

        <div
          className="flex animate-fade-up flex-col items-start gap-4 sm:flex-row sm:items-center"
          style={{ animationDelay: "240ms" }}
        >
          <Button href="#join" size="lg" variant="primary">
            Gabung Komunitas
          </Button>
          <StoreBadge href={siteConfig.playStoreUrl} store="playstore" />
        </div>

        <dl
          className="grid max-w-xl animate-fade-up grid-cols-3 gap-6 border-t border-white/15 pt-8"
          style={{ animationDelay: "360ms" }}
        >
          {statItems.map((stat) => (
            <div key={stat.label}>
              <dt className="text-2xl font-bold sm:text-3xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-1 text-xs font-medium uppercase tracking-wide text-white/60 sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCommunityStats } from "@/lib/firestore-data";

export async function About() {
  const stats = await getCommunityStats();

  const statItems = [
    { label: "Anggota Aktif", value: stats.memberCount, suffix: "+" },
    { label: "Spot Latihan", value: stats.spotCount, suffix: "" },
    { label: "Event Terlaksana", value: stats.eventsHeldCount, suffix: "+" },
  ];

  return (
    <Section id="about" className="bg-background">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Tentang Kami"
            title="Komunitas Street Workout Asli Banyumas"
            description="Vangard lahir dari semangat anak-anak Banyumas yang ingin membangun tubuh dan komunitas lewat calisthenics — tanpa gym, tanpa alat mahal, cukup modal semangat dan pull-up bar terdekat."
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-3">
          {statItems.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 120}>
              <div className="rounded-2xl border border-surface-variant bg-surface p-8 text-center transition-shadow hover:shadow-lg hover:shadow-primary/10">
                <p className="text-4xl font-bold text-primary">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

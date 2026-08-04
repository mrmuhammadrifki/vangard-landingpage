import { Clock, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { fallbackSchedules } from "@/lib/content";
import { getUpcomingSchedules, type ScheduleItem } from "@/lib/firestore-data";

function DateBadge({ item }: { item: ScheduleItem }) {
  if (item.date) {
    const d = new Date(item.date);
    return (
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-vangard-gradient text-on-primary">
        <span className="text-xl font-bold leading-none">
          {new Intl.DateTimeFormat("id-ID", { day: "numeric" }).format(d)}
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-wide">
          {new Intl.DateTimeFormat("id-ID", { month: "short" }).format(d)}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-primary/30 bg-primary/5 px-1 text-center">
      <span className="text-[11px] font-bold leading-tight text-primary">
        {item.dayLabel}
      </span>
    </div>
  );
}

function mapsUrl(item: Pick<ScheduleItem, "location" | "latitude" | "longitude">) {
  const query =
    item.latitude !== undefined && item.longitude !== undefined
      ? `${item.latitude},${item.longitude}`
      : item.location;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export async function Schedule() {
  const schedules = await getUpcomingSchedules();
  const items: ScheduleItem[] = schedules.length > 0 ? schedules : fallbackSchedules;

  return (
    <Section id="schedule" className="bg-background">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Jadwal & Event"
            title="Latihan Rutin dan Event Komunitas"
            description="Datang ke sesi latihan rutin, ikut event komunitas, kenalan dengan anggota baru, dan nikmati serunya berkembang bersama."
          />
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 120}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-surface-variant bg-surface p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10"
            >
              {index === 0 && (
                <span className="absolute right-5 top-5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-on-primary">
                  Terdekat
                </span>
              )}
              <div className="flex items-center gap-4">
                <DateBadge item={item} />
                <div className="min-w-0 flex-1">
                  <p className="truncate pr-16 font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    {item.timeStart} - {item.timeEnd}
                  </p>
                </div>
              </div>

              {item.description && (
                <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              )}

              <Button
                href={mapsUrl(item)}
                variant="outline"
                size="sm"
                className="mt-auto w-full gap-2"
              >
                <Navigation className="h-4 w-4" />
                Buka di Google Maps
              </Button>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

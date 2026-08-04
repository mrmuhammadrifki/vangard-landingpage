import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { fallbackSpots } from "@/lib/content";
import { getFeaturedSpots, type Spot } from "@/lib/firestore-data";

function mapsUrl(spot: Pick<Spot, "name" | "address" | "latitude" | "longitude">) {
  const query =
    spot.latitude !== undefined && spot.longitude !== undefined
      ? `${spot.latitude},${spot.longitude}`
      : `${spot.name} ${spot.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export async function NearbySpots() {
  const spots = await getFeaturedSpots();
  const items = spots.length > 0 ? spots : fallbackSpots;

  return (
    <Section id="spots" className="bg-background">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Spot Latihan"
            title="Spot Calisthenics Favorit di Banyumas"
            description="Temukan berbagai spot latihan yang sering digunakan komunitas Vangard. Pilih lokasi terdekat dan mulai latihan bersama."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {items.map((spot, index) => (
            <Reveal key={spot.id} delay={index * 120} className="h-full">
            <Card className="flex h-full flex-col overflow-hidden">
              <Image
                src={spot.imageUrl}
                alt={spot.name}
                width={480}
                height={280}
                quality={95}
                unoptimized={spot.imageUrl.startsWith("http")}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-40 w-full object-cover sm:h-52"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-semibold text-ink sm:truncate">{spot.name}</p>
                <p className="mt-1 flex items-start gap-1.5 text-sm text-muted sm:items-center">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" />
                  <span className="sm:truncate">{spot.address}</span>
                </p>
                {"description" in spot && spot.description && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted sm:line-clamp-2">
                    {spot.description}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {spot.facilities.map((facility) => (
                    <span
                      key={facility}
                      className="rounded-full bg-surface-variant px-3 py-1 text-xs font-medium text-ink"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
                <Button
                  href={mapsUrl(spot)}
                  variant="outline"
                  size="sm"
                  className="mt-6 w-full gap-2"
                >
                  <Navigation className="h-4 w-4" />
                  Buka di Google Maps
                </Button>
              </div>
            </Card>
            </Reveal>
          ))}
        </div>
        <div className="text-center">
          <Button href="#app" variant="outline">
            Lihat semua spot di aplikasi
          </Button>
        </div>
      </Container>
    </Section>
  );
}

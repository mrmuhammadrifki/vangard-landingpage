import Image from "next/image";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "#about", label: "Tentang" },
  { href: "#app", label: "Aplikasi" },
  { href: "#spots", label: "Spot Latihan" },
  { href: "#gallery", label: "Galeri" },
  { href: "#schedule", label: "Jadwal" },
  { href: "#join", label: "Gabung" },
];

export function Footer() {
  return (
    <footer className="bg-vangard-gradient text-on-primary">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo-mark.png"
            alt="Logo Vangard"
            width={40}
            height={40}
          />
          <div>
            <p className="font-bold">{siteConfig.name}</p>
            <p className="text-sm text-white/70">
              Komunitas Calisthenics {siteConfig.city}
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-4 text-sm">
          <a
            href={siteConfig.instagramUrl}
            className="text-white/80 hover:text-white"
          >
            Instagram
          </a>
          <a
            href={siteConfig.whatsappUrl}
            className="text-white/80 hover:text-white"
          >
            WhatsApp
          </a>
        </div>
      </Container>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {siteConfig.name}. Semua hak cipta dilindungi.
      </div>
    </footer>
  );
}

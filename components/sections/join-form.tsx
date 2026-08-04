"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { joinFormSchema, type JoinFormValues } from "@/lib/schemas/join";
import { siteConfig } from "@/lib/site-config";

const inputClass =
  "w-full rounded-xl border border-surface-variant bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function JoinForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JoinFormValues>({
    resolver: zodResolver(joinFormSchema),
    defaultValues: { experienceLevel: "pemula" },
  });

  function buildWhatsappRedirectUrl(values: JoinFormValues) {
    const message = `Halo Vangard! Saya ${values.name} ingin gabung komunitas (level: ${values.experienceLevel}).`;
    return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  async function onSubmit(values: JoinFormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      reset();
      window.location.assign(buildWhatsappRedirectUrl(values));
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="join" className="bg-surface">
      <Container className="max-w-2xl space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Gabung Komunitas"
            title="Siap Jadi Bagian dari Vangard?"
            description="Isi formulir di bawah dan tim kami akan menghubungimu melalui WhatsApp. Sampai ketemu di sesi latihan berikutnya."
          />
        </Reveal>

        {status === "success" ? (
          <div className="animate-pop-in space-y-4 rounded-2xl border border-surface-variant bg-background p-8 text-center">
            <p className="font-semibold text-ink">
              Terima kasih, tim kami akan menghubungi kamu.
            </p>
            <p className="text-sm text-muted">
              Sambil menunggu, yuk follow sosial media dan join grup WhatsApp
              komunitas kami.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href={siteConfig.whatsappUrl} variant="primary">
                Join WhatsApp
              </Button>
              <Button href={siteConfig.instagramUrl} variant="outline">
                Follow Instagram
              </Button>
            </div>
          </div>
        ) : (
          <Reveal delay={100}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">
                Nama Lengkap
              </label>
              <input
                {...register("name")}
                className={inputClass}
                placeholder="Nama kamu"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-error">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">
                Nomor WhatsApp
              </label>
              <input
                {...register("whatsappNumber")}
                className={inputClass}
                placeholder="08xxxxxxxxxx"
              />
              {errors.whatsappNumber && (
                <p className="mt-1 text-xs text-error">
                  {errors.whatsappNumber.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">
                Email (opsional)
              </label>
              <input
                {...register("email")}
                type="email"
                className={inputClass}
                placeholder="nama@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">
                Level Pengalaman
              </label>
              <select {...register("experienceLevel")} className={inputClass}>
                <option value="pemula">Pemula</option>
                <option value="menengah">Menengah</option>
                <option value="lanjutan">Lanjutan</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">
                Pesan (opsional)
              </label>
              <textarea
                {...register("message")}
                rows={3}
                className={cn(inputClass, "resize-none")}
                placeholder="Ceritakan alasanmu ingin bergabung"
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-error">
                Gagal mengirim data. Coba lagi atau hubungi kami lewat
                WhatsApp.
              </p>
            )}

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Mengirim..." : "Gabung Sekarang"}
            </Button>
          </form>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}

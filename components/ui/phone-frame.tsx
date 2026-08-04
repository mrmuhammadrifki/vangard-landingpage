import Image from "next/image";
import { cn } from "@/lib/cn";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PhoneFrame({ src, alt, className, priority }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] w-[220px] shrink-0 rounded-[2.75rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-2xl shadow-black/50",
        className
      )}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[2.25rem]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          quality={95}
          sizes="(min-width: 640px) 210px, 150px"
          className="object-cover"
        />
      </div>
      <div className="absolute top-0 left-1/2 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-neutral-900" />
    </div>
  );
}

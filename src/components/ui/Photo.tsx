"use client";

import { src, type Img } from "@/content/images";
import { cn } from "@/lib/utils";

const widths = [400, 700, 1100, 1600, 2200];

type Props = { img: Img; sizes?: string; priority?: boolean; className?: string; /** imgix focal-point zoom for detail views */ zoom?: boolean; alt?: string };

/** Responsive CDN image. One retry, then a local illustrated bottle so layouts never show a broken picture. */
export function Photo({ img, sizes = "(min-width: 64rem) 33vw, 100vw", priority, className, zoom, alt }: Props) {
  const extra = zoom ? "&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.9&h=1400" : "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(img.id, 1100, extra)}
      srcSet={zoom ? undefined : widths.map((w) => `${src(img.id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt ?? img.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      onError={(e) => {
        const el = e.currentTarget;
        const tries = Number(el.dataset.tries ?? 0);
        if (tries > 1) return;
        el.dataset.tries = String(tries + 1);
        el.removeAttribute("srcset");
        el.src = tries === 0 ? `${src(img.id, 900)}&retry=1` : "/fallback.svg";
      }}
      style={img.focus ? { objectPosition: img.focus } : undefined}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

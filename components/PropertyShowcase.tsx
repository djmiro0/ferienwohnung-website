"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Messages } from "@/lib/i18n";

type Slide = { src: string; alt: string; name: string; href: string };

export function PropertyShowcase({ slides, copy }: { slides: Slide[]; copy: Messages["gallery"] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = slides[index];

  function move(direction: number) {
    setIndex((value) => (value + slides.length + direction) % slides.length);
  }

  function handleKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  }

  return (
    <div
      className="showcase"
      role="group"
      aria-label={copy.galleryLabel}
      onTouchStart={({ touches }) => {
        start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={({ changedTouches }) => {
        if (!start.current) return;
        const dx = changedTouches[0].clientX - start.current.x;
        const dy = changedTouches[0].clientY - start.current.y;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        start.current = null;
      }}
    >
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== index}
          fill
          preload={i === 0}
          quality={88}
          sizes="(max-width: 760px) 100vw, 55vw"
        />
      ))}
      <div className="showcase-caption" aria-live="polite" aria-atomic="true">
        <span className="showcase-count">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        <Link href={current.href} onKeyDown={handleKey}>{current.name} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="showcase-controls">
        <button type="button" aria-label={copy.previousLabel} onKeyDown={handleKey} onClick={() => move(-1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12H3m8-8-8 8 8 8" />
          </svg>
        </button>
        <button type="button" aria-label={copy.nextLabel} onKeyDown={handleKey} onClick={() => move(1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h18m-8-8 8 8-8 8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

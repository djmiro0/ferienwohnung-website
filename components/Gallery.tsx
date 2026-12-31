"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type GalleryProps = {
  name: string;
  photos: { src: string; alt: string }[];
  copy: {
    galleryLabel: string;
    openPhoto: string;
    allPhotos: string;
    close: string;
    closeLabel: string;
    dialogLabel: string;
    previous: string;
    previousLabel: string;
    next: string;
    nextLabel: string;
    photoCount: string;
  };
};

export function Gallery({ name, photos, copy }: GalleryProps) {
  const count = photos.length;
  const preview = photos.slice(0, 5);
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const allPhotos = copy.allPhotos.replace("{count}", String(count));

  useEffect(() => {
    if (!isOpen) return;

    const trigger = opener.current;
    const viewer = dialog.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    viewer?.showModal();

    const handleKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft") setActive((value) => (value === null ? null : (value - 1 + count) % count));
      if (event.key === "ArrowRight") setActive((value) => (value === null ? null : (value + 1) % count));
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      viewer?.close();
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen, count]);

  return (
    <>
      <div className="gallery-grid" role="group" aria-label={`${copy.galleryLabel} ${name}`}>
        {preview.map((photo, index) => (
          <button
            className="gallery-item"
            type="button"
            key={photo.src}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setActive(index);
            }}
            aria-haspopup="dialog"
            aria-label={
              index === preview.length - 1
                ? `${allPhotos}: ${photo.alt}`
                : `${copy.openPhoto} ${index + 1}: ${photo.alt}`
            }
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={index === 0 ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 720px) 50vw, 25vw"}
            />
            {index === preview.length - 1 && (
              <span className="gallery-count">{allPhotos}</span>
            )}
          </button>
        ))}
      </div>

      {isOpen && createPortal(
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label={`${copy.dialogLabel} ${name}`}
          onCancel={() => setActive(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setActive(null)}
            aria-label={copy.closeLabel}
          >
            {copy.close}
            <span aria-hidden="true">×</span>
          </button>

          <div className="lightbox-image">
            <Image
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="100vw"
              loading="eager"
            />
          </div>

          <div className="lightbox-controls">
            <button type="button" onClick={() => setActive((active - 1 + count) % count)} aria-label={copy.previousLabel}>
              <span aria-hidden="true">←</span> {copy.previous}
            </button>
            <span role="status" aria-atomic="true">
              <span aria-hidden="true">{active + 1} / {count}</span>
              <span className="sr-only">
                {copy.photoCount.replace("{current}", String(active + 1)).replace("{total}", String(count))}
                {". "}{photos[active].alt}
              </span>
            </span>
            <button type="button" onClick={() => setActive((active + 1) % count)} aria-label={copy.nextLabel}>
              {copy.next} <span aria-hidden="true">→</span>
            </button>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}

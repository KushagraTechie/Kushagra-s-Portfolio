"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { publicAsset } from "@/lib/site-paths";

type Props = {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  imageSizes?: string;
  children?: ReactNode;
};

export default function ImageLightbox({
  src,
  alt,
  caption,
  className = "",
  imageSizes = "90vw",
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  const viewer = open && typeof document !== "undefined" ? createPortal(
    <div
      className="lightbox-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <section className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={caption}>
        <button
          ref={closeRef}
          type="button"
          className="lightbox-close"
          onClick={() => setOpen(false)}
          aria-label="Close image viewer"
        >×</button>
        <div className={`lightbox-image${imageReady ? " is-ready" : ""}`}>
          <Image
            src={publicAsset(src)}
            alt={alt}
            fill
            sizes="(max-width: 700px) 96vw, 90vw"
            preload
            onLoad={() => setImageReady(true)}
            onError={() => setImageReady(true)}
          />
          {!imageReady && <span className="lightbox-loading-mark" aria-hidden="true">Loading image</span>}
        </div>
        <div className="lightbox-caption">
          <div><strong>{caption}</strong><p>{alt}</p></div>
          <span>Press <kbd>Esc</kbd> to close</span>
        </div>
      </section>
    </div>,
    document.body,
  ) : null;

  return <>
    <button
      ref={triggerRef}
      type="button"
      className={`lightbox-trigger ${className}`}
      onClick={() => {
        setImageReady(false);
        setOpen(true);
      }}
      aria-label={`Open image: ${caption}`}
      aria-haspopup="dialog"
    >
      {children ?? <Image src={publicAsset(src)} alt={alt} fill sizes={imageSizes} />}
      <span className="lightbox-open-mark" aria-hidden="true">⤢</span>
    </button>
    {viewer}
  </>;
}

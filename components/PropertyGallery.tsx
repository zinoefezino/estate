"use client";
import Image from "next/image";
import { useState } from "react";

export default function PropertyGallery({ images, title, badge }: { images: { id: string; url: string }[]; title: string; badge: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];
  return (
    <div>
      <div className="relative h-80 overflow-hidden rounded-3xl sm:h-[30rem]">
        <Image src={current.url} alt={title} fill priority className="object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">{badge}</span>
        <span className="absolute bottom-4 right-4 rounded-full bg-navy/80 px-3 py-1 text-xs font-semibold text-white">{active + 1} / {images.length}</span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button key={img.id} type="button" onClick={() => setActive(i)} aria-label={`View photo ${i + 1}`}
              className={`relative h-20 overflow-hidden rounded-2xl border-2 sm:h-24 ${i === active ? "border-copper" : "border-transparent"}`}>
              <Image src={img.url} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

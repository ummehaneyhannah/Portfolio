"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Campus photo banner. With several photos they fade in turn; reduced motion keeps the first. */
export default function PhotoFade({ photos, alt }: { photos: string[]; alt: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % photos.length), 4000);
    return () => clearInterval(t);
  }, [photos.length]);

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-t-[inherit] bg-navy-100">
      {photos.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt={n === i ? alt : ""}
          aria-hidden={n === i ? undefined : true}
          fill
          sizes="(max-width: 768px) 100vw, 360px"
          className={`object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden="true" />
    </div>
  );
}

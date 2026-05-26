"use client";

import { useEffect, useState } from "react";

type Props = {
  images: string[];
  title?: string;
};

export default function CaseSlider({ images, title }: Props) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const next = () => {
    setDirection("next");
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setDirection("prev");
    setIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection("next");
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full">

      {/* FRAME */}
      <div className="relative w-full h-[450px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">

        {/* ONLY CURRENT IMAGE (SAFE + STABLE) */}
        <img
          src={images[index]}
          alt="project"
          className={`
            w-full h-full object-cover transition-all duration-700 ease-in-out
            ${direction === "next" ? "translate-x-0" : "translate-x-0"}
          `}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/25"></div>

        {/* TITLE */}
        {title && (
          <div className="absolute bottom-4 left-4 bg-black/60 px-4 py-2 rounded-xl text-sm border border-white/10">
            {title}
          </div>
        )}

        {/* LEFT ARROW */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-3 rounded-full transition"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-3 rounded-full transition"
        >
          ›
        </button>

        {/* COUNTER */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-4 py-1 rounded-full text-sm border border-white/10">
          {index + 1} / {images.length}
        </div>

      </div>
    </div>
  );
}
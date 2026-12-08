"use client";

import React, { useEffect, useState } from "react";

interface EditorialHeroProps {
  onOrderClick?: () => void;
  imageSrc?: string;
  imageAlt?: string;
  brandName?: string;
}

// Prevent the intro sequence from replaying unnecessarily during client-side navigation
let hasPlayedHeroIntro = false;

export function EditorialHero({
  onOrderClick,
  imageSrc = "/Home-Surfer.png",
  imageAlt = "Surfer with surfboard overlooking rolling Atlantic waves at dusk",
  brandName = "ALIE",
}: EditorialHeroProps) {
  const [skipIntro] = useState(() => hasPlayedHeroIntro);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    hasPlayedHeroIntro = true;

    const img = new window.Image();
    img.src = imageSrc;
    if (img.complete) {
      setImageReady(true);
    } else {
      img.onload = () => setImageReady(true);
      img.onerror = () => setImageReady(true);
    }
  }, [imageSrc]);

  const letters = brandName.split("");

  return (
    <section
      aria-label={`${brandName} Cinematic Introduction`}
      className="relative w-full h-screen min-h-[640px] bg-[#0B0B0C] text-white overflow-hidden select-none"
    >
      {/* Stage 3: Full-Viewport Surfing Photograph Reveal */}
      <div
        className={`absolute inset-0 will-change-transform transition-opacity duration-500 ${
          imageReady ? "opacity-100" : "opacity-0"
        } ${skipIntro ? "" : "animate-hero-bg"}`}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle corner contrast anchoring without heavy artificial bars */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 12% 14%, rgba(12, 130, 143, 0.5) 0%, rgba(11,11,12,0) 48%), radial-gradient(circle at 86% 86%, rgba(11,11,12,0.56) 0%, rgba(11,11,12,0) 52%), radial-gradient(circle at 14% 90%, rgba(11,11,12,0.42) 0%, rgba(11,11,12,0) 42%)",
          }}
        />
      </div>

      {/* Quiet Top Navigation */}
      <div
        className={`absolute top-0 inset-x-0 z-20 px-6 py-6 md:px-[40px] md:py-[28px] flex items-center justify-end md:block ${
          skipIntro ? "" : "animate-hero-chrome"
        }`}
      >
        <div className="flex items-center justify-end gap-5 md:block">
          {/* Small brand symbol positioned around center/right (~62% from left on desktop) */}
          <div className="md:absolute md:left-[62%] md:top-[28px] md:-translate-x-1/2 flex items-center">
            <svg
              viewBox="0 0 32 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-[26px] w-auto text-white"
              aria-label="ALIE Brand Symbol"
              role="img"
            >
              <path
                d="M16 3L5 25h4.2l6.8-14.2L22.8 25H27L16 3Z"
                fill="currentColor"
              />
              <path
                d="M9.5 19.5h13"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </div>

          {/* Single prominent ORDER NOW pill button in top-right corner */}
          <div className="md:flex md:justify-end">
            <button
              type="button"
              onClick={onOrderClick}
              className="bg-[#FFFFFF] text-[#0A0A0A] rounded-[999px] px-[22px] py-[9px] text-[12px] font-semibold tracking-[0.06em] uppercase leading-none transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              ORDER NOW
            </button>
          </div>
        </div>
      </div>

      {/* Stage 1 & 2: Oversized ALIE Wordmark (Libre Baskerville, animates upward to upper-left) */}
      <div className="relative z-10 px-6 pt-5 md:px-[40px] md:pt-[20px] pointer-events-none">
        <h1
          className={`will-change-transform font-[family-name:var(--font-libre-baskerville)] font-normal uppercase text-white text-[18vw] md:text-[13vw] leading-[0.88] tracking-[-0.04em] ${
            skipIntro ? "" : "animate-hero-wordmark"
          }`}
        >
          {letters.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className={skipIntro ? "inline-block" : "animate-hero-letter"}
              style={
                skipIntro
                  ? undefined
                  : { animationDelay: `${idx * 105}ms` }
              }
            >
              {char}
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom Asymmetric Editorial Copy */}
      <div
        className={`absolute inset-x-0 bottom-7 md:bottom-[36px] z-10 px-6 md:px-[40px] ${
          skipIntro ? "" : "animate-hero-chrome"
        }`}
      >
        <div className="flex flex-col-reverse md:flex-row md:items-end justify-between gap-7">
          {/* Bottom-Left: Short understated editorial line */}
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.16em] leading-[1.45] text-white/85 max-w-[260px]">
            BUILT FOR THE OCEAN. MADE FOR THE UNCONVENTIONAL.
          </p>

          {/* Bottom-Right: Short, elegant brand description */}
          <p className="text-[20px] sm:text-[24px] lg:text-[27px] font-normal leading-[1.24] tracking-[-0.02em] text-white max-w-[440px] text-left">
            Born from a deeper connection with the ocean, ALIE creates
            surfboards for those who find their freedom beyond the shoreline.
          </p>
        </div>
      </div>
    </section>
  );
}

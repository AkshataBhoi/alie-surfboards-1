
"use client";

import React, { useEffect, useState } from "react";
import "./BrandIntro.css";

let hasPlayedBrandIntro = false;

const HOLD_DURATION = 1050;
const ZOOM_START = HOLD_DURATION;
const FADE_START = 2450;
const INTRO_COMPLETE = 2950;

export function BrandIntro() {
  const [visible, setVisible] = useState(() => !hasPlayedBrandIntro);
  const [phase, setPhase] = useState("intro");

  useEffect(() => {
    if (!visible) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let zoomTimer;
    let fadeTimer;
    let finishTimer;

    if (reducedMotion) {
      finishTimer = window.setTimeout(() => {
        hasPlayedBrandIntro = true;
        setVisible(false);
      }, HOLD_DURATION);
    } else {
      zoomTimer = window.setTimeout(() => {
        setPhase("zooming");
      }, ZOOM_START);

      fadeTimer = window.setTimeout(() => {
        setPhase("fading");
      }, FADE_START);

      finishTimer = window.setTimeout(() => {
        hasPlayedBrandIntro = true;
        setVisible(false);
      }, INTRO_COMPLETE);
    }

    return () => {
      window.clearTimeout(zoomTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(finishTimer);

      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
  className={`brand-intro ${
    phase === "zooming" || phase === "fading"
      ? "brand-intro--zooming"
      : ""
  } ${phase === "fading" ? "brand-intro--fading" : ""}`}
  role="region"
  aria-label="ALIE Surfboards brand introduction"
>
      {/* Everything inside this layer moves like a camera scene */}
      <div className="brand-intro__camera">

        <div className="brand-intro__atmosphere" />
        <div className="brand-intro__grain" />

        <div className="brand-intro__content">

          {/* Top editorial text */}
          <div className="brand-intro__top">
            <span>INDEPENDENT SURF CULTURE</span>
            <span>EST. FOR THE OCEAN</span>
          </div>

          {/* Oversized background wordmark */}
          <div className="brand-intro__ghost" aria-hidden="true">
            ALIE
          </div>

          {/* Main logo */}
          <div className="brand-intro__center">

            <div className="brand-intro__eyebrow">
              THE ART OF THE OCEAN
            </div>

            <h1 className="brand-intro__wordmark">
              {"ALIE".split("").map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {letter}
                </span>
              ))}
            </h1>

            <div className="brand-intro__subtitle">
              <span />
              SURFBOARDS
              <span />
            </div>

          </div>

          {/* Bottom editorial text */}
          <div className="brand-intro__bottom">

            <p>
              BUILT FOR THE
              <br />
              UNBOUND.
            </p>

            <div className="brand-intro__scroll">
              <span>FIND YOUR ELEMENT</span>
              <div />
            </div>

            <p className="brand-intro__location">
              MADE FOR THE COAST
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useId, useRef } from "react";

/**
 * Draws an animated, aerial-style ocean water texture onto a 2D canvas.
 * Uses layered swells, specular wave crests, and subtle seafoam glints
 * so the ALIE wordmark is filled with living ocean motion.
 */
function useOceanCanvas(canvasRef, enabled) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      // Render at half viewport resolution for silky wave gradients & 60fps performance
      const w = Math.max(320, Math.floor(window.innerWidth * 0.5));
      const h = Math.max(200, Math.floor(window.innerHeight * 0.5));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = (now) => {
      const t = (now - startTime) * 0.001;
      const w = canvas.width;
      const h = canvas.height;

      // Deep ocean base gradient
      const base = ctx.createLinearGradient(0, 0, w * 0.4, h);
      base.addColorStop(0, "#071b29");
      base.addColorStop(0.45, "#0d3545");
      base.addColorStop(0.8, "#145363");
      base.addColorStop(1, "#0a2533");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Layered rolling ocean swells
      const waveCount = 14;
      for (let i = 0; i < waveCount; i++) {
        const progress = i / waveCount;
        const baseY = h * (0.06 + progress * 0.92);
        const amp = 10 + (i % 4) * 5;
        const freq = 0.011 + (i % 3) * 0.004;
        const speed = 0.55 + (i % 5) * 0.14;
        const phase = i * 1.35;

        ctx.beginPath();
        ctx.moveTo(0, h);

        for (let x = 0; x <= w; x += 10) {
          const swell1 = Math.sin(x * freq + t * speed + phase) * amp;
          const swell2 =
            Math.cos(x * (freq * 1.7) - t * (speed * 0.8) + phase * 0.7) *
            (amp * 0.45);
          const y = baseY + swell1 + swell2;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(w, h);
        ctx.closePath();

        const alpha = 0.14 + (i % 3) * 0.05;
        if (i % 3 === 0) {
          ctx.fillStyle = `rgba(16, 74, 85, ${alpha + 0.12})`;
        } else if (i % 3 === 1) {
          ctx.fillStyle = `rgba(75, 99, 130, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(164, 181, 196, ${alpha * 0.75})`;
        }
        ctx.fill();

        // Subtle sunlit wave crest highlight
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const swell1 = Math.sin(x * freq + t * speed + phase) * amp;
          const swell2 =
            Math.cos(x * (freq * 1.7) - t * (speed * 0.8) + phase * 0.7) *
            (amp * 0.45);
          const y = baseY + swell1 + swell2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          i % 2 === 0
            ? "rgba(227, 195, 157, 0.22)"
            : "rgba(205, 213, 219, 0.26)";
        ctx.lineWidth = i % 4 === 0 ? 2 : 1.2;
        ctx.stroke();
      }

      // Soft sunlit surface shimmer
      const shimmerX = w * (0.5 + 0.18 * Math.sin(t * 0.35));
      const shimmerY = h * (0.45 + 0.12 * Math.cos(t * 0.28));
      const shimmer = ctx.createRadialGradient(
        shimmerX,
        shimmerY,
        10,
        shimmerX,
        shimmerY,
        w * 0.55
      );
      shimmer.addColorStop(0, "rgba(227, 195, 157, 0.18)");
      shimmer.addColorStop(0.5, "rgba(164, 181, 196, 0.08)");
      shimmer.addColorStop(1, "rgba(7, 23, 57, 0)");
      ctx.fillStyle = shimmer;
      ctx.fillRect(0, 0, w, h);

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [canvasRef, enabled]);
}

/**
 * VideoText
 *
 * Renders looping ocean motion (canvas texture or video) inside oversized
 * SVG-masked typography so document fonts and GPU zoom transforms stay crisp.
 */
export function VideoText({
  src,
  useOceanTexture = true,
  text = "ALIE",
  className = "",
  maskClassName = "",
  videoClassName = "",
  hasError = false,
  isZooming = false,
  onVideoReady,
  onVideoError,
}) {
  const rawId = useId();
  const maskId = `alie-video-mask-${rawId.replace(/:/g, "")}`;
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const readyNotifiedRef = useRef(false);

  const shouldUseCanvas = useOceanTexture || !src || hasError;

  useOceanCanvas(canvasRef, shouldUseCanvas);

  useEffect(() => {
    if (shouldUseCanvas) {
      if (!readyNotifiedRef.current) {
        readyNotifiedRef.current = true;
        onVideoReady?.();
      }
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const notifyReady = () => {
      if (cancelled || readyNotifiedRef.current) return;
      readyNotifiedRef.current = true;
      onVideoReady?.();
    };

    const handleCanPlay = () => notifyReady();
    const handleError = () => {
      if (!cancelled) onVideoError?.();
    };

    video.addEventListener("loadeddata", handleCanPlay);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("playing", handleCanPlay);
    video.addEventListener("error", handleError);

    if (video.readyState >= 2) {
      notifyReady();
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => notifyReady())
        .catch(() => {
          if (!cancelled && video.readyState < 2) {
            onVideoError?.();
          } else {
            notifyReady();
          }
        });
    }

    return () => {
      cancelled = true;
      video.removeEventListener("loadeddata", handleCanPlay);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("playing", handleCanPlay);
      video.removeEventListener("error", handleError);
    };
  }, [shouldUseCanvas, onVideoReady, onVideoError]);

  return (
    <div className={`video-text ${className}`} aria-hidden="true">
      {shouldUseCanvas ? (
        <canvas
          ref={canvasRef}
          className={`video-text__video ${isZooming ? "video-text__video--zooming" : ""} ${videoClassName}`}
        />
      ) : (
        <video
          ref={videoRef}
          className={`video-text__video ${isZooming ? "video-text__video--zooming" : ""} ${videoClassName}`}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => onVideoError?.()}
        />
      )}

      {/* Inverted SVG mask: Dark charcoal backdrop with transparent ALIE letter cutout */}
      <svg
        className={`video-text__mask-svg ${maskClassName}`}
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              fill="black"
              className="video-text__svg-wordmark"
            >
              {text}
            </text>
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          className="video-text__backdrop-rect"
          mask={`url(#${maskId})`}
        />
      </svg>
    </div>
  );
}

"use client";
import React, { useState } from "react";

export function Photo({
  className = "",
  src = "/public/alie-coast.png",
  alt = "Surfer overlooking the Atlantic coast",
}: {
  className?: string;
  src?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={alt}
      className={className}
    >
      <rect width="800" height="500" fill="#104a55" />
      <path
        d="M0 270Q200 130 400 290T800 270V500H0Z"
        fill="#267c91"
      />
      <path
        d="M0 320Q200 200 400 330T800 320"
        stroke="#e6eff0"
        fill="none"
        strokeWidth="12"
      />
    </svg>
  ) : (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

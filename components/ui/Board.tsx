import React from "react";
import type { Product } from "../../data/products";

export function Board({
  product,
  small = false,
}: {
  product: Product;
  small?: boolean;
}) {
  const fish = product.type === "Fish Surfboards";
  return (
    <svg
      viewBox="0 0 180 440"
      role="img"
      aria-label={`${product.name}, ${product.color === "#eeeae1" ? "ivory" : "ocean-inspired"
        } surfboard`}
      className={`${small ? "h-24" : "h-72 lg:h-80"
        } w-auto max-w-full drop-shadow-[14px_15px_8px_#122d291b] transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-105`}
    >
      <defs>
        <linearGradient id={`g${product.id}`}>
          <stop stopColor="#ffffff" stopOpacity=".5" />
          <stop offset=".35" stopColor={product.color} />
          <stop offset="1" stopColor="#102d35" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <path
        d={
          fish
            ? "M90 28C40 50 29 176 37 302L43 397L90 374L137 397L143 302C151 176 140 50 90 28Z"
            : "M90 12C49 20 35 141 38 283C39 345 48 407 67 423Q90 432 113 423C132 407 141 345 142 283C145 141 131 20 90 12Z"
        }
        fill={product.color}
        stroke="#183b3c"
        strokeOpacity=".22"
      />
      <path
        d={
          fish
            ? "M90 28C40 50 29 176 37 302L43 397L90 374L137 397L143 302C151 176 140 50 90 28Z"
            : "M90 12C49 20 35 141 38 283C39 345 48 407 67 423Q90 432 113 423C132 407 141 345 142 283C145 141 131 20 90 12Z"
        }
        fill={`url(#g${product.id})`}
      />
      <path d="M90 25v385" stroke="#836c46" strokeWidth="1" opacity=".55" />
      <text
        x="90"
        y="280"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="14"
        letterSpacing="2"
        fill="#17383a"
        transform="rotate(-90 90 280)"
      >
        ALIE
      </text>
      <path
        d="m82 311 8-13 8 13Z"
        fill="none"
        stroke="#17383a"
        strokeWidth=".8"
      />
    </svg>
  );
}

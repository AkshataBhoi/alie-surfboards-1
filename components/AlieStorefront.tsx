"use client";

import React, { useEffect, useRef, useState } from "react";
import { EditorialHero } from "./EditorialHero";
import { FaInstagram, FaPinterestP } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { Highlighter } from "@/components/ui/highlighter"
import { FiTool, FiActivity, FiArrowUpRight } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";

const values = [
  {
    number: "01",
    label: "OUR MATERIALS",
    title: "Considered materials",
    description:
      "Responsibly sourced blanks. Bio-based resins. A lighter footprint, without compromising the ride.",
    Icon: LuLeaf,
  },
  {
    number: "02",
    label: "OUR CRAFT",
    title: "Human hands. Real craft.",
    description:
      "Every curve and contour refined by experienced shapers who understand the ocean as well as you do.",
    Icon: FiTool,
  },
  {
    number: "03",
    label: "OUR PHILOSOPHY",
    title: "Performance with soul",
    description:
      "Timeless shapes, modern thinking. Boards that feel as good on your hundredth wave as your first.",
    Icon: FiActivity,
  },
];

// The single source of truth for the anatomy section. Coordinates use the real
// ALIE board image: the board sits with its nose at the LOWER-LEFT and its tail
// (traction pad + fins) at the UPPER-RIGHT, matching /surfboard.png.
// x / y  → hotspot position as a percentage of the board image box.
// calloutY → label position as a percentage of the stage height.
// crop → a real close-up crop of the same board image (background-size / -position).
const BOARD_SRC = "/surfboard.png";

type Feature = {
  id: string;
  title: string;
  description: string;
  detail: string;
  x: number;
  y: number;
  calloutY: number;
  side: "left" | "right";
  crop: { size: string; pos: string };
};

const features: Feature[] = [
  {
    id: "nose",
    title: "Precision Nose",
    description: "Sleek and responsive for effortless rides.",
    detail: "The pointed front tip — a refined profile for smooth water entry.",
    x: 8,
    y: 85,
    calloutY: 62,
    side: "left",
    crop: { size: "320% 320%", pos: "0% 100%" },
  },
  {
    id: "design",
    title: "Iconic Design",
    description: "A timeless look that rides with you.",
    detail: "The ALIE wordmark and finish along the central deck.",
    x: 42,
    y: 56,
    calloutY: 14,
    side: "right",
    crop: { size: "320% 320%", pos: "38% 59%" },
  },
  {
    id: "rails",
    title: "Smooth Rails",
    description: "Fluid curves for superior manoeuvrability.",
    detail: "The smooth curved outer edge that shapes every turn.",
    x: 60,
    y: 64,
    calloutY: 80,
    side: "right",
    crop: { size: "320% 320%", pos: "64% 70%" },
  },
  {
    id: "grip",
    title: "Grip Tail",
    description: "Maximum control in every turn.",
    detail: "The black textured traction pad near the rear of the board.",
    x: 80,
    y: 30,
    calloutY: 10,
    side: "left",
    crop: { size: "320% 320%", pos: "94% 21%" },
  },
  {
    id: "fins",
    title: "Performance Fins",
    description: "Built for speed, stability and flow.",
    detail: "Fins set underneath the rear section for drive and control.",
    x: 87,
    y: 46,
    calloutY: 46,
    side: "right",
    crop: { size: "320% 320%", pos: "100% 44%" },
  },
];

type Product = {
  id: number;
  name: string;
  type: string;
  price: number;
  color: string;
  length: string;
  tag: string;
};

type Line = {
  id: number;
  size: string;
  color: string;
  qty: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "The Drifter",
    type: "Longboards",
    price: 895,
    color: "#d9c8a9",
    length: "9’2”",
    tag: "THE SOULFUL CLASSIC",
  },
  {
    id: 2,
    name: "The Nomad",
    type: "Fish Surfboards",
    price: 745,
    color: "#9aada3",
    length: "5’8”",
    tag: "SMALL WAVES. ENDLESS POSSIBILITIES.",
  },
  {
    id: 3,
    name: "The Phantom",
    type: "Performance Boards",
    price: 825,
    color: "#eeeae1",
    length: "6’2”",
    tag: "PRECISION IN EVERY TURN",
  },
  {
    id: 4,
    name: "The Current",
    type: "Shortboards",
    price: 795,
    color: "#89a7ae",
    length: "6’0”",
    tag: "FOLLOW YOUR OWN LINE",
  },
  {
    id: 5,
    name: "The Solstice",
    type: "Longboards",
    price: 945,
    color: "#c5aa8c",
    length: "9’6”",
    tag: "MADE FOR THE LONG WAY HOME",
  },
  {
    id: 6,
    name: "The Tidal",
    type: "Fish Surfboards",
    price: 765,
    color: "#c8ccc1",
    length: "5’6”",
    tag: "A DIFFERENT KIND OF FLOW",
  },
];

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

const categories = [
  "All boards",
  "Shortboards",
  "Longboards",
  "Fish Surfboards",
  "Performance Boards",
];

function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, React.ReactNode> = {
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
    bag: (
      <>
        <path d="M5 7h14l1 14H4L5 7Z" />
        <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      </>
    ),
    heart: (
      <path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-4 4 1 9 8 15 7-6 12-11 8-15Z" />
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    plus: <path d="M5 12h14M12 5v14" />,
    wave: (
      <>
        <path d="M2 15c5 0 4-10 11-10 5 0 5 6 1 6 2 4 5 4 8 4M2 20h20" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      className={`w-5 h-5 shrink-0 ${className}`}
      aria-hidden="true"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

function Board({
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

function Photo({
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

const button =
  "min-h-12 px-7 inline-flex items-center justify-center gap-4 bg-[#0b2935] text-white text-sm transition-colors hover:bg-[#267c91] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#267c91]";
const input =
  "w-full min-h-12 border border-[#0b2935]/25 bg-transparent px-4 text-sm outline-none focus:border-[#267c91] focus:ring-1 focus:ring-[#267c91]";

export function AlieStorefront() {
  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(products[0]);
  const [cart, setCart] = useState<Line[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [category, setCategory] = useState("All boards");
  const [sort, setSort] = useState("Featured");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sizeFilter, setSizeFilter] = useState("All sizes");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [size, setSize] = useState("9’2”");
  const [color, setColor] = useState("Natural");
  const [qty, setQty] = useState(1);
  const [gallery, setGallery] = useState(0);
  const [message, setMessage] = useState("");
  const [country, setCountry] = useState("United States");
  const [shipping, setShipping] = useState("standard");
  const [discount, setDiscount] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Optional: fallback to current year or null so SSR doesn't render empty text
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const [active, setActive] = useState<string | null>(null);

  // Surfboard anatomy — connector + marker geometry, measured from the DOM so the
  // SVG curves stay anchored to the board and callouts at every screen size.
  const anatomyRef = useRef<HTMLDivElement | null>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const circleRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [anatomySize, setAnatomySize] = useState({ w: 0, h: 0 });
  const [anatomyLines, setAnatomyLines] = useState<Record<string, string>>({});

  useEffect(() => {
    const stage = anatomyRef.current;
    if (!stage) return;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const next: Record<string, string> = {};
      features.forEach((feature) => {
        const hotspot = hotspotRefs.current[feature.id];
        const circle = circleRefs.current[feature.id];
        if (!hotspot || !circle) return;

        const hr = hotspot.getBoundingClientRect();
        const cr = circle.getBoundingClientRect();

        const sx = hr.left - rect.left + hr.width / 2;
        const sy = hr.top - rect.top + hr.height / 2;
        const ex = cr.left - rect.left + cr.width / 2;
        const ey = cr.top - rect.top + cr.height / 2;

        // End the stroke on the circle's edge so it reads as connected to the image.
        const dx = ex - sx;
        const dy = ey - sy;
        const len = Math.hypot(dx, dy) || 1;
        const radius = cr.width / 2;
        const tx = ex - (dx / len) * radius;
        const ty = ey - (dy / len) * radius;

        // Smooth single-bend curve: leaves the circle horizontally, then flows into
        // the hotspot along one gentle arc (no tight mid-swing S, no self-crossing).
        const vx = tx - sx;
        const vy = ty - sy;
        const horiz = vx >= 0 ? -1 : 1; // lead-out direction from the circle
        const lead = Math.min(Math.abs(vx) * 0.45, len * 0.45);
        const c1x = tx - vx * 0.65;
        const c1y = ty - vy * 0.65;
        const c2x = tx + horiz * lead;
        const c2y = ty;
        next[feature.id] =
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} ` +
          `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      });

      setAnatomySize({ w: rect.width, h: rect.height });
      setAnatomyLines(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    const timer = window.setTimeout(measure, 400);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(timer);
    };
  }, []);

  const total = cart.reduce(
    (sum, l) => sum + (products.find((p) => p.id === l.id)?.price ?? 0) * l.qty,
    0
  );
  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  const shippingCost =
    shipping === "express" ? 95 : country === "United States" ? 0 : 65;

  const [activeProductId, setActiveProductId] = useState(
    products[2]?.id ?? products[0]?.id
  );
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("alie-cart") || "[]");
      if (Array.isArray(saved)) setCart(saved);
    } catch {
      /* storage unavailable */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("alie-cart", JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 4500);
    return () => clearTimeout(t);
  }, [message]);

  useEffect(() => {
    if (!drawer) return;
    const before = document.activeElement as HTMLElement;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
      if (e.key === "Tab") {
        const nodes = panel.current?.querySelectorAll<HTMLElement>(
          "button, a, input, select"
        );
        if (!nodes?.length) return;
        if (e.shiftKey && document.activeElement === nodes[0]) {
          e.preventDefault();
          nodes[nodes.length - 1].focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === nodes[nodes.length - 1]
        ) {
          e.preventDefault();
          nodes[0].focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = old;
      before?.focus();
    };
  }, [drawer]);

  function go(next: string) {
    setPage(next);
    setMobile(false);
    setSearchOpen(false);
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(p: Product) {
    setSelected(p);
    setSize(p.length);
    setColor("Natural");
    setQty(1);
    setGallery(0);
    go("Product");
  }

  function add(p: Product, n = 1, s = p.length, c = "Natural") {
    setCart((prev) => {
      const found = prev.find(
        (l) => l.id === p.id && l.size === s && l.color === c
      );
      return found
        ? prev.map((l) => (l === found ? { ...l, qty: l.qty + n } : l))
        : [...prev, { id: p.id, qty: n, size: s, color: c }];
    });
    setDrawer(true);
  }

  function changeLine(index: number, change: number) {
    setCart((prev) =>
      prev
        .map((l, i) => (i === index ? { ...l, qty: l.qty + change } : l))
        .filter((l) => l.qty > 0)
    );
  }

  function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      "You’re on the list. Welcome to the ALIE community. Saved in this browser only."
    );
    try {
      localStorage.setItem(
        "alie-newsletter",
        String(new FormData(e.currentTarget).get("email"))
      );
    } catch {
      /* storage unavailable */
    }
    e.currentTarget.reset();
  }

  function ProductCard({ p }: { p: Product }) {
    return (
      <article className="group min-w-0">
        <div className="relative bg-[#edece6] h-80 lg:h-96 flex items-center justify-center overflow-hidden">
          <button
            onClick={() => openProduct(p)}
            className="absolute inset-0 flex items-center justify-center w-full"
            aria-label={`View ${p.name}`}
          >
            <Board product={p} />
          </button>
          <span className="absolute top-4 left-4 text-xs tracking-wider">
            {p.id === 1 ? "BESTSELLER" : p.id === 3 ? "NEW ARRIVAL" : ""}
          </span>
          <button
            aria-label={`Save ${p.name} to wishlist`}
            aria-pressed={wishlist.includes(p.id)}
            onClick={() =>
              setWishlist((w) =>
                w.includes(p.id) ? w.filter((id) => id !== p.id) : [...w, p.id]
              )
            }
            className={`absolute top-2 right-2 h-11 w-11 flex items-center justify-center ${wishlist.includes(p.id)
              ? "text-[#a04432] [&_svg]:fill-current"
              : ""
              }`}
          >
            <Icon name="heart" />
          </button>
          <button
            aria-label={`Quick add ${p.name}`}
            onClick={() => add(p)}
            className="absolute bottom-3 right-3 bg-white w-11 h-11 flex items-center justify-center hover:bg-[#dce9e6]"
          >
            <Icon name="plus" />
          </button>
        </div>
        <div className="pt-5 flex justify-between gap-2">
          <button onClick={() => openProduct(p)} className="text-left">
            <h3 className="font-serif text-2xl">{p.name}</h3>
            <p className="text-sm text-[#53676b] mt-1">
              {p.type.replace(" Surfboards", "")}{" "}
              <span className="mx-1">/</span> {p.length}
            </p>
          </button>
          <span className="text-sm pt-1.5">{money(p.price)}</span>
        </div>
        <div className="flex gap-1.5 mt-3" aria-label="Available colors">
          <span
            className="w-3 h-3 rounded-full border border-[#0b2935]/30"
            style={{ background: p.color }}
          />
          <span className="w-3 h-3 rounded-full bg-[#ddd2bc] border border-[#0b2935]/20" />
          <span className="w-3 h-3 rounded-full bg-[#f3f0e7] border border-[#0b2935]/20" />
        </div>
      </article>
    );
  }

  function CartLines() {
    return (
      <div className="divide-y divide-[#0b2935]/15">
        {cart.map((l, i) => {
          const p = products.find((item) => item.id === l.id)!;
          return (
            <div key={`${l.id}${l.size}${l.color}`} className="flex gap-5 py-6">
              <div className="bg-[#eeede6] w-24 min-w-24 flex items-center justify-center py-3">
                <Board product={p} small />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-3">
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <span className="text-sm">{money(p.price * l.qty)}</span>
                </div>
                <p className="text-sm text-[#53676b] mt-2">
                  {l.size} / {l.color}
                </p>
                <p className="text-xs text-[#53676b] mt-1">
                  {money(p.price)} each
                </p>
                <div className="flex justify-between mt-3">
                  <div className="flex items-center border border-[#0b2935]/20">
                    <button
                      aria-label={`Decrease ${p.name} quantity`}
                      onClick={() => changeLine(i, -1)}
                      className="w-11 h-11"
                    >
                      −
                    </button>
                    <span className="text-sm px-2">{l.qty}</span>
                    <button
                      aria-label={`Increase ${p.name} quantity`}
                      onClick={() => changeLine(i, 1)}
                      className="w-11 h-11"
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-xs underline min-h-11"
                    onClick={() =>
                      setCart((c) => c.filter((_, j) => j !== i))
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {!count && (
          <p className="py-12 text-[#53676b]">
            Your next adventure is waiting. Find your board.
          </p>
        )}
      </div>
    );
  }

  const filtered = products
    .filter(
      (p) =>
        (category === "All boards" || p.type === category) &&
        p.price <= maxPrice &&
        (sizeFilter === "All sizes" ||
          (sizeFilter === "Under 7 ft"
            ? !p.length.startsWith("9")
            : p.length.startsWith("9"))) &&
        `${p.name} ${p.type}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sort === "Price: low to high"
        ? a.price - b.price
        : sort === "Price: high to low"
          ? b.price - a.price
          : a.id - b.id
    );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f8f7f3] text-[#0b2935] font-sans">
      {/* <div className="bg-[#0b2935] text-white text-center text-xs tracking-[.12em] py-2.5 px-4">
        BUILT FOR THE OCEAN. MADE FOR THE JOURNEY.{" "}
        <span className="hidden md:inline mx-4">—</span>
        <span className="hidden md:inline">
          {" "}
          COMPLIMENTARY US SHIPPING ON ALL BOARDS
        </span>
      </div> */}

      {page !== "Home" && (
        <header className="bg-[#f8f7f3] relative z-30 border-b border-[#0b2935]/10">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 h-22 flex items-center justify-between gap-6">
            <button
              onClick={() => go("Home")}
              aria-label="ALIE home"
              className="text-[44px] tracking-[.08em] font-serif leading-none"
            >
              ALIE
              <span className="block text-[9px] font-sans tracking-[.37em] text-center mt-1">
                SURFBOARDS
              </span>
            </button>

            <nav
              className="hidden md:flex items-center gap-8 lg:gap-10 text-sm"
              aria-label="Main navigation"
            >
              {["Home", "Shop", "Contact"].map((n) => (
                <button
                  key={n}
                  onClick={() => go(n)}
                  className={`min-h-11 border-b ${page === n
                    ? "border-[#0b2935]"
                    : "border-transparent hover:border-[#0b2935]"
                    }`}
                >
                  {n}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-1 md:gap-3">
              <button
                aria-label="Search products"
                className="w-11 h-11 flex items-center justify-center"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Icon name="search" />
              </button>
              <button
                aria-label="Account information"
                onClick={() => go("Account")}
                className="hidden md:flex w-11 h-11 items-center justify-center"
              >
                <Icon name="user" />
              </button>
              <button
                aria-label={`Open shopping bag, ${count} items`}
                onClick={() => setDrawer(true)}
                className="min-w-11 h-11 flex gap-2 items-center justify-center"
              >
                <Icon name="bag" />
                <span className="text-xs">{count}</span>
              </button>
              <button
                aria-label="Toggle menu"
                aria-expanded={mobile}
                className="md:hidden w-11 h-11 flex items-center justify-center"
                onClick={() => setMobile(!mobile)}
              >
                <Icon name={mobile ? "close" : "menu"} />
              </button>
            </div>
          </div>

          {mobile && (
            <nav className="md:hidden px-6 pb-6 grid">
              {["Home", "Shop", "Contact", "Account"].map(
                (n) => (
                  <button
                    key={n}
                    className="text-left min-h-12 border-t border-[#0b2935]/10"
                    onClick={() => go(n)}
                  >
                    {n}
                  </button>
                )
              )}
            </nav>
          )}

          {searchOpen && (
            <form
              className="px-6 py-5 flex gap-3 max-w-3xl mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                go("Shop");
              }}
            >
              <input
                autoFocus
                aria-label="Search board names or types"
                className={input}
                placeholder="Find your next board..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className={button}>Search</button>
            </form>
          )}
        </header>
      )}

      {page === "Home" && (
        <main>
          <EditorialHero onOrderClick={() => go("Shop")} />
          {/* <div className="border-b border-[#0b2935]/15 py-5 flex flex-wrap justify-center gap-x-12 gap-y-4 px-5 text-xs tracking-[.1em]">
            <span>↟ &nbsp; CRAFTED WITH PURPOSE</span>
            <span>≈ &nbsp; OCEAN-INSPIRED DESIGN</span>
            <span>◌ &nbsp; BUILT TO GO FURTHER</span>
            <span className="hidden md:inline">↗ &nbsp; SHIPPED WORLDWIDE</span>
          </div> */}



          
<section className="max-w-[1320px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-28 overflow-hidden">

  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">

    <div>
      <p className="text-[10px] tracking-[0.28em] uppercase text-[#A68768] mb-5">
        The ALIE collection
      </p>

      <h2 className="font-serif text-4xl md:text-6xl text-[#0b2935] tracking-tight leading-none">
        Find your flow<span className="text-[#A68768]">.</span>
      </h2>
    </div>

    <div className="max-w-[360px] md:text-right">
      <p className="text-sm leading-7 text-[#687a77] mb-4">
        Every wave asks something different. Find the shape
        that feels right, from quick turns to effortless glide.
      </p>

      <button
        onClick={() => go("Shop")}
        className="hidden md:inline-flex items-center gap-3 text-[10px] tracking-[0.18em] uppercase text-[#0b2935] border-b border-[#0b2935]/30 pb-2 hover:gap-5 transition-all duration-300"
      >
        Explore all boards <Icon name="arrow" />
      </button>
    </div>

  </div>

  {/* Three Board Showcase */}
  {(() => {
    const currentIndex = Math.max(
      0,
      products.findIndex(p => p.id === activeProductId)
    );

    const visibleProducts = [-1, 0, 1].map(offset =>
      products[
        (currentIndex + offset + products.length) % products.length
      ]
    );

    return (
      <div className="relative">

        <div className="flex items-stretch justify-center gap-3 md:gap-5 lg:gap-7">

          {visibleProducts.map((p, index) => {
            const isActive = p.id === activeProductId;

            return (
              <div
                key={p.id}
                onClick={() => setActiveProductId(p.id)}
                className={`
                  relative min-w-[82%] sm:min-w-[48%] lg:min-w-0
                  shrink-0 lg:shrink
                  transition-all duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  cursor-pointer
                  ${isActive
                    ? "lg:flex-[1.35] lg:-translate-y-3"
                    : "lg:flex-[0.85] lg:translate-y-3"
                  }
                `}
              >

                <div
                  className={`
                    h-full transition-all duration-500
                    ${isActive
                      ? "shadow-[0_25px_55px_rgba(11,41,53,0.12)]"
                      : "shadow-[0_8px_25px_rgba(11,41,53,0.05)] lg:scale-[0.96]"
                    }
                  `}
                >
                  <ProductCard p={p} />
                </div>

                {/* Active underline */}
                <div
                  className={`
                    absolute -bottom-5 left-1/2 -translate-x-1/2
                    h-[2px] bg-[#A68768]
                    transition-all duration-500
                    ${isActive ? "w-12 opacity-100" : "w-0 opacity-0"}
                  `}
                />

              </div>
            );
          })}

        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-7 mt-12 md:mt-14">

          <button
            aria-label="Previous board"
            onClick={() =>
              setActiveProductId(
                products[(currentIndex - 1 + products.length) % products.length].id
              )
            }
            className="w-10 h-10 rounded-full border border-[#0b2935]/20 text-[#0b2935] hover:bg-[#0b2935] hover:text-white transition-all duration-300"
          >
            ←
          </button>

          <span className="text-[11px] tracking-[0.2em] text-[#687a77]">
            {String(currentIndex + 1).padStart(2, "0")}
            <span className="mx-2 text-[#A68768]">/</span>
            {String(products.length).padStart(2, "0")}
          </span>

          <button
            aria-label="Next board"
            onClick={() =>
              setActiveProductId(
                products[(currentIndex + 1) % products.length].id
              )
            }
            className="w-10 h-10 rounded-full border border-[#0b2935]/20 text-[#0b2935] hover:bg-[#0b2935] hover:text-white transition-all duration-300"
          >
            →
          </button>

        </div>

      </div>
    );
  })()}

  {/* Mobile / secondary CTA */}
  <button
    onClick={() => go("Shop")}
    className={`${button} md:hidden mt-8 w-full justify-center`}
  >
    Explore all boards <Icon name="arrow" />
  </button>

</section>


          <section className="bg-[linear-gradient(to_bottom,#eaf3f8_0%,#d5e8f2_45%,#c5deeb_60%,#eaf3f8_100%)] px-5 py-20 md:py-24 overflow-hidden">

            <div className="max-w-[1400px] mx-auto">

              {/* Heading */}
              <div className="text-center">
                <p className="text-[10px] tracking-[0.32em] text-[#5b7891] mb-4">
                  SURFBOARD ANATOMY
                </p>

                <h2 className="text-4xl md:text-5xl font-light text-[#10243d]">
                  Built for the <span className="italic text-[#5b93c7]">Waves</span>
                </h2>

                <div className="w-16 h-px bg-[#9bbcd8] mx-auto mt-7" />
              </div>

              {/* ---------- Desktop / tablet stage ---------- */}
              <div
                ref={anatomyRef}
                onMouseLeave={() => setActive(null)}
                className="relative mt-8 h-[560px] lg:h-[620px] hidden md:block"
              >

                {/* Water atmosphere */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[74%] h-[62%] rounded-full bg-[#a9d5ef]/25 blur-[100px]" />
                </div>

                {/* Surfboard — nose lower-left, tail upper-right (matches the asset) */}
                <div className="absolute left-1/2 top-1/2 z-0 w-[50%] max-w-[640px] aspect-[1919/820] -translate-x-1/2 -translate-y-1/2">
                  <img
                    src={BOARD_SRC}
                    alt="ALIE surfboard"
                    className="w-full h-full object-contain drop-shadow-[0_28px_22px_rgba(15,49,76,0.20)]"
                    draggable="false"
                  />
                </div>

                {/* Connectors — paths measured from the real marker + image positions */}

                {/* Premium connector system */}
                {anatomySize.w > 0 && (
                  <svg
                    className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-visible"
                    width={anatomySize.w}
                    height={anatomySize.h}
                    viewBox={`0 0 ${anatomySize.w} ${anatomySize.h}`}
                    fill="none"
                  >
                    <defs>
                      {/* Subtle ocean-blue connector gradient */}
                      <linearGradient
                        id="anatomyConnectorGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#9BBBD3" />
                        <stop offset="100%" stopColor="#6E9FC5" />
                      </linearGradient>

                      {/* Very restrained active-line glow */}
                      <filter
                        id="anatomyLineGlow"
                        x="-30%"
                        y="-30%"
                        width="160%"
                        height="160%"
                      >
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {features.map((feature) => {
                      const d = anatomyLines[feature.id];
                      if (!d) return null;

                      const isActive = active === feature.id;
                      const isInactive = active !== null && !isActive;

                      return (
                        <g key={feature.id}>
                          {/* White separation layer */}
                          <path
                            d={d}
                            stroke="#FFFFFF"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity={isInactive ? 0.35 : 0.8}
                            vectorEffect="non-scaling-stroke"
                          />

                          {/* Main connector */}
                          <path
                            d={d}
                            stroke={
                              isActive
                                ? "#528BB8"
                                : "url(#anatomyConnectorGradient)"
                            }
                            strokeWidth={isActive ? 1.5 : 0.85}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity={isInactive ? 0.2 : isActive ? 1 : 0.65}
                            filter={isActive ? "url(#anatomyLineGlow)" : undefined}
                            vectorEffect="non-scaling-stroke"
                            className="transition-all duration-500 ease-out"
                          />
                        </g>
                      );
                    })}
                  </svg>
                )}


                {/* Hotspot layer — same box as the board, so markers sit on the real components */}
                <div className="absolute left-1/2 top-1/2 z-30 w-[50%] max-w-[640px] aspect-[1919/820] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  {features.map((feature) => {
                    const isActive = active === feature.id;

                    return (
                      <button
                        key={feature.id}
                        type="button"
                        ref={(el) => {
                          hotspotRefs.current[feature.id] = el;
                        }}
                        aria-label={`Show ${feature.title} detail`}
                        aria-pressed={isActive}
                        onMouseEnter={() => setActive(feature.id)}
                        onFocus={() => setActive(feature.id)}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive(feature.id)}
                        style={{ left: `${feature.x}%`, top: `${feature.y}%` }}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2
                w-5 h-5 rounded-full border flex items-center justify-center
                transition-all duration-300
                ${isActive
                            ? "scale-150 bg-[#dcecfb] border-[#5b93c7] shadow-[0_0_0_6px_rgba(91,147,199,0.16)]"
                            : "bg-white border-[#a7bfd6] hover:scale-125"
                          }`}
                      >
                        <span className="text-[10px] leading-none text-[#5b93c7]">+</span>
                      </button>
                    );
                  })}
                </div>

                {/* Feature callouts */}
                {features.map((feature) => {
                  const isActive = active === feature.id;
                  const left = feature.side === "left";

                  return (
                    <button
                      key={feature.id}
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActive(feature.id)}
                      onFocus={() => setActive(feature.id)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(feature.id)}
                      style={{ top: `${feature.calloutY}%` }}
                      className={`absolute z-40 w-[190px] lg:w-[225px] xl:w-[250px]
                  flex items-start gap-3 lg:gap-4 transition-all duration-300
                  ${left ? "left-0 flex-row-reverse text-right" : "right-0 flex-row text-left"}`}
                    >
                      <div
                        ref={(el) => {
                          circleRefs.current[feature.id] = el;
                        }}
                        role="img"
                        aria-label={`${feature.title} close-up`}
                        style={{
                          backgroundColor: "#dbe9f7",
                          backgroundImage: `url('${BOARD_SRC}')`,
                          backgroundSize: feature.crop.size,
                          backgroundPosition: feature.crop.pos,
                          backgroundRepeat: "no-repeat",
                        }}
                        className={`shrink-0 w-[60px] h-[60px] lg:w-[72px] lg:h-[72px] rounded-full overflow-hidden border
                    transition-all duration-300
                    ${isActive
                            ? "border-[#5b93c7] scale-105 ring-4 ring-[#5b93c7]/15 shadow-[0_12px_30px_rgba(38,86,133,0.26)]"
                            : "border-white/70 shadow-[0_8px_20px_rgba(15,49,76,0.14)]"
                          }`}
                      />

                      <div className={`flex-1 min-w-0 transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-90"}`}>
                        <span className={`block text-[9px] tracking-[0.22em] mb-1.5 transition-colors duration-300 ${isActive ? "text-[#5b93c7]" : "text-[#8b9dae]"
                          }`}>
                          {feature.id.toUpperCase()}
                        </span>

                        <span className={`block font-serif text-base lg:text-xl leading-tight mb-1.5 transition-colors duration-300 ${isActive ? "text-[#10243d]" : "text-[#5c6e82]"
                          }`}>
                          {feature.title}
                        </span>

                        <span className="block text-[10px] lg:text-[11px] leading-5 text-[#6b7d91]">
                          {feature.description}
                        </span>

                        <span className={`block h-px mt-3 transition-all duration-300 ${left ? "ml-auto" : ""
                          } ${isActive ? "w-12 bg-[#5b93c7]" : "w-6 bg-[#bcccd9]"}`} />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* ---------- Mobile layout ---------- */}
              <div className="md:hidden mt-10">

                <div className="relative mx-auto w-[68%] max-w-[300px] board-float-mobile">
                  <img
                    src={BOARD_SRC}
                    alt="ALIE surfboard"
                    className="w-full h-auto object-contain drop-shadow-[0_22px_18px_rgba(15,49,76,0.20)]"
                    draggable="false"
                  />
                </div>

                <div className="mt-10 space-y-5">
                  {features.map((feature) => {
                    const isActive = active === feature.id;

                    return (
                      <button
                        key={feature.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActive(isActive ? null : feature.id)}
                        className={`w-full flex items-center gap-4 rounded-2xl border px-4 py-3 text-left
                    transition-all duration-300
                    ${isActive
                            ? "border-[#bcd8ef] bg-white/80 shadow-[0_10px_24px_rgba(38,86,133,0.12)]"
                            : "border-transparent bg-white/40"
                          }`}
                      >
                        <div
                          role="img"
                          aria-label={`${feature.title} close-up`}
                          style={{
                            backgroundColor: "#dbe9f7",
                            backgroundImage: `url('${BOARD_SRC}')`,
                            backgroundSize: feature.crop.size,
                            backgroundPosition: feature.crop.pos,
                            backgroundRepeat: "no-repeat",
                          }}
                          className={`shrink-0 w-14 h-14 rounded-full overflow-hidden border transition-all duration-300 ${isActive ? "border-[#5b93c7]" : "border-white/70"
                            }`}
                        />

                        <div className="min-w-0">
                          <span className="block text-[9px] tracking-[0.22em] mb-1 text-[#7d8fa2]">
                            {feature.id.toUpperCase()}
                          </span>

                          <span className={`block font-serif text-lg leading-tight mb-1 transition-colors duration-300 ${isActive ? "text-[#10243d]" : "text-[#50647a]"
                            }`}>
                            {feature.title}
                          </span>

                          <span className="block text-[11px] leading-5 text-[#6b7d91]">
                            {feature.description}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active feature detail */}
              <div className="text-center mt-8 min-h-[60px]">
                <p className="text-[9px] tracking-[0.25em] text-[#7d92a7] mb-2">
                  EXPLORE THE DETAILS
                </p>

                <p className="text-sm text-[#304b66] transition-opacity duration-300">
                  {features.find((item) => item.id === active)?.detail ??
                    "Hover or tap a marker to reveal each detail."}
                </p>
              </div>

            </div>

            <style>{`
        @keyframes boardFloatMobile {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-8px) rotate(-1deg); }
        }

        .board-float-mobile {
          animation: boardFloatMobile 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .board-float-mobile {
            animation: none;
          }
        }
      `}</style>

          </section>

          {/* <section className="grid md:grid-cols-2 bg-[#e8e9e1]">
            <Photo className="h-96 md:h-[570px] w-full object-cover object-[78%_center]" />
            <div className="p-8 md:p-14 lg:p-20 flex flex-col justify-center items-start">
              <p className="text-xs tracking-[.2em] mb-5">
                MORE THAN A SURFBOARD
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl leading-[1.1]">
                Crafted for the connection between you and the ocean.
              </h2>
              <p className="text-sm text-[#425c61] leading-7 mt-6 max-w-md">
                That first paddle out. The quiet before a set. The feeling that
                stays long after you leave the water. We build boards for these
                moments — with intention, integrity, and a deep respect for the
                sea.
              </p>
              <button
                onClick={() => go("About")}
                className="mt-7 border-b min-h-11 text-sm flex items-center gap-9"
              >
                Explore our story <Icon name="arrow" />
              </button>
            </div>
          </section> */}


          {/* FIND YOUR FLOW — Minimal Product Editorial */}
          <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-24 md:py-32">

            {/* Section Heading */}
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">

              <p className="text-[10px] tracking-[0.28em] uppercase text-[#8a927f] mb-5">
                Explore the collection
              </p>

              <h2 className="font-serif text-4xl md:text-6xl text-[#0b2935] tracking-tight leading-[1.05] mb-6">
                Find your flow<span className="text-[#a58b6c]">.</span>
              </h2>

              <p className="max-w-[460px] text-sm md:text-base leading-7 text-[#687a77]">
                Every wave asks something different. Find the shape
                that feels right, from quick turns to effortless glide.
              </p>

            </div>

            {/* Thin Editorial Divider */}
            <div className="w-full h-px bg-[#0b2935]/15 mb-8" />

            {/* Product Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">

              {categories.slice(1).map((c, i) => {
                const product = products[[3, 0, 1, 2][i]];

                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCategory(c);
                      go("Shop");
                    }}
                    aria-label={`Explore ${c} surfboards`}
                    className="group text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78969a] focus-visible:ring-offset-4"
                  >

                    {/* Product Image Stage */}
                    <div className="relative h-[350px] sm:h-[390px] md:h-[420px] bg-[#f0f1ec] overflow-hidden flex items-center justify-center border border-[#0b2935]/[0.06]">

                      {/* Small Collection Index */}
                      <span className="absolute top-5 left-5 text-[10px] tracking-[0.18em] text-[#87918a]">
                        0{i + 1}
                      </span>

                      {/* Board — static presentation, no hover rotation */}
                      <div className="relative flex items-center justify-center rotate-[12deg] transition-none">
                        <div className="[&>svg]:!transform-none [&>svg]:!transition-none">
                          <Board product={product} />
                        </div>
                      </div>

                      {/* Explore indicator */}
                      <div className="absolute bottom-5 right-5 w-9 h-9 rounded-full border border-[#0b2935]/20 flex items-center justify-center text-[#0b2935] transition-colors duration-300 group-hover:bg-[#0b2935] group-hover:text-white group-hover:border-[#0b2935]">
                        <Icon name="arrow" />
                      </div>

                    </div>

                    {/* Product Information */}
                    <div className="pt-5">

                      <div className="flex items-center justify-between gap-3">

                        <h3 className="font-serif text-[22px] md:text-[24px] text-[#0b2935]">
                          {c}
                        </h3>

                        <span className="text-[10px] tracking-[0.12em] text-[#929990] uppercase">
                          {product?.length}
                        </span>

                      </div>

                      <div className="flex items-center justify-between mt-2">

                        <p className="text-xs text-[#84908a]">
                          {product?.name}
                        </p>

                        <span className="text-[10px] tracking-[0.13em] uppercase text-[#657a76] opacity-0 translate-x-[-5px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                          Discover
                        </span>

                      </div>

                      {/* Underline */}
                      <div className="relative h-px bg-[#0b2935]/10 mt-5 overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-0 bg-[#a58b6c] transition-all duration-500 group-hover:w-full" />
                      </div>

                    </div>

                  </button>
                );
              })}

            </div>

            {/* Closing Note */}
            <div className="flex items-center justify-between mt-12 pt-6 border-t border-[#0b2935]/10">

              <p className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#8a938c]">
                Shaped for the way you ride.
              </p>

              <p className="font-serif italic text-sm text-[#8a938c]">
                ALIE Surfboards
              </p>

            </div>

          </section>


          {/* <section className="bg-[#102b32] text-[#e8e3d8] px-7 py-24 md:py-32">

            <div className="max-w-7xl mx-auto">

              {/* Heading }
              <div className="text-center mb-20 md:mb-24">

                <p className="text-[10px] tracking-[0.35em] text-[#a7aaa0] mb-8">
                  THE ALIE PHILOSOPHY
                </p>

                <h2 className="font-serif text-4xl md:text-6xl leading-[1.15]">
                  Good things take shape<span className="text-[#a7aaa0]">.</span>
                </h2>

                <p className="text-sm text-[#b5b8b0] mt-6 leading-7 max-w-md mx-auto">
                  An appreciation for the details, the materials and the craft
                  behind every board.
                </p>

              </div>

              {/* Three columns }
              <div className="grid md:grid-cols-3 border-t border-[#a8b2ac]/25">

                {values.map(({ number, label, title, description, Icon }) => (
                  <div
                    key={number}
                    className="group py-10 md:py-12 md:px-10 border-b md:border-b-0 md:border-r last:border-r-0 border-[#a8b2ac]/25 first:md:pl-0"
                  >

                    <div className="flex justify-between items-center mb-14">

                      <span className="text-[11px] tracking-widest text-[#a7aaa0]">
                        {number}
                      </span>

                      <span className="text-[9px] tracking-[0.24em] text-[#a7aaa0]">
                        {label}
                      </span>

                    </div>

                    <Icon className="w-[19px] h-[19px] text-[#c2c2b6] mb-8 stroke-[1.2]" />

                    <h3 className="font-serif text-2xl md:text-[27px] mb-5">
                      {title}
                    </h3>

                    <p className="text-[13px] leading-7 text-[#b5b8b0] max-w-xs">
                      {description}
                    </p>

                    <div className="mt-10 w-8 h-px bg-[#a8b2ac]/50 transition-all duration-500 group-hover:w-16" />

                  </div>
                ))}

              </div>

              {/* Footer statement }
              <div className="mt-16 flex justify-center">
                <p className="text-[9px] tracking-[0.3em] text-[#a7aaa0]">
                  LESS, BUT BETTER.
                </p>
              </div>

            </div>
          </section> */}


          {/* <section className="relative h-[460px] flex items-center justify-center text-white text-center">
            <Photo className="absolute inset-0 w-full h-full object-cover object-bottom" />
            <div className="absolute inset-0 bg-[#062732]/45" />
            <div className="relative">
              <p className="text-xs tracking-[.22em]">
                NOT ALL PATHS ARE ON LAND.
              </p>
              <h2 className="font-serif text-7xl md:text-8xl my-5 italic">
                Find Your Line.
              </h2>
              <button
                onClick={() => go("Journal")}
                className="border-b min-h-11 text-sm"
              >
                Stories from the water &nbsp; ↗
              </button>
            </div>
          </section> */}
        </main>
      )}

      {page === "Shop" && (
        <main className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-20">
          <div className="py-14 md:py-20 border-b border-[#0b2935]/15">
            <p className="text-xs tracking-[.2em] mb-4">THE ALIE COLLECTION</p>
            <h1 className="font-serif text-6xl md:text-7xl">
              Your next wave starts here.
            </h1>
            <p className="text-sm text-[#53676b] mt-5">
              Purposeful shapes. Endless possibilities. Find the board that
              moves you.
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2 md:gap-7 py-5 border-b border-[#0b2935]/15"
            role="tablist"
            aria-label="Board categories"
          >
            {categories.map((c) => (
              <button
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                key={c}
                className={`min-h-11 text-sm px-3 ${category === c
                  ? "bg-[#0b2935] text-white"
                  : "hover:bg-[#e6eff0]"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-end gap-4 py-7">
            <label className="text-xs grid gap-2">
              BUDGET · UP TO {money(maxPrice)}
              <input
                aria-label="Maximum price"
                type="range"
                min="700"
                max="1000"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(+e.target.value)}
                className="w-44 accent-[#104a55] min-h-11"
              />
            </label>
            <label className="text-xs grid gap-2">
              SIZE
              <select
                className={input}
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
              >
                {["All sizes", "Under 7 ft", "Over 9 ft"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <span className="text-sm mr-auto pb-3">
              {filtered.length} boards · All in stock
            </span>
            <select
              aria-label="Sort products"
              className={`${input} !w-auto`}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {[
                "Featured",
                "Price: low to high",
                "Price: high to low",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          {filtered.length ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h2 className="font-serif text-3xl mb-6">
                No boards match your search.
              </h2>
              <button
                className={button}
                onClick={() => {
                  setCategory("All boards");
                  setMaxPrice(1000);
                  setSizeFilter("All sizes");
                  setSearch("");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </main>
      )}

      {page === "Product" && (
        <main className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-8">
          <button onClick={() => go("Shop")} className="text-sm min-h-11 mb-5">
            Shop / {selected.type} / {selected.name}
          </button>
          <div className="grid md:grid-cols-2 gap-9 lg:gap-20">
            <div className="min-w-0">
              <div className="h-[490px] lg:h-[620px] bg-[#eae9e2] flex items-center justify-center overflow-hidden">
                {gallery === 2 ? (
                  <Photo className="w-full h-full object-cover" />
                ) : (
                  <div className={gallery === 1 ? "rotate-12 scale-150" : "scale-150"}>
                    <Board product={selected} />
                  </div>
                )}
              </div>
              <div className="flex gap-3 mt-3 overflow-x-auto">
                {["Front view", "Rail detail", "In the wild"].map((s, i) => (
                  <button
                    aria-label={s}
                    aria-pressed={gallery === i}
                    key={s}
                    onClick={() => setGallery(i)}
                    className={`w-28 min-w-28 h-28 flex items-center justify-center bg-[#eae9e2] border ${gallery === i ? "border-[#104a55]" : "border-transparent"
                      }`}
                  >
                    {i === 2 ? (
                      <Photo className="w-full h-full object-cover" />
                    ) : (
                      <Board product={selected} small />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-4">
              <p className="text-xs tracking-[.18em]">{selected.tag}</p>
              <h1 className="text-6xl font-serif mt-4">{selected.name}</h1>
              <p className="text-xl my-5">
                {money(selected.price)}{" "}
                <span className="text-xs text-[#53676b] ml-3">
                  USD · Taxes calculated at checkout
                </span>
              </p>
              <p className="text-sm leading-7 text-[#53676b]">
                For the days you wish would never end. {selected.name} pairs a
                timeless outline with a beautifully balanced ride. Effortless
                paddle speed, flowing turns, and a connection to every wave.
              </p>
              <div className="mt-7">
                <label className="text-sm block mb-3">Size — {size}</label>
                <div className="flex gap-3">
                  {[
                    selected.length,
                    selected.id === 1 ? "9’6”" : "6’4”",
                    selected.id === 1 ? "9’8”" : "6’6”",
                  ].map((s) => (
                    <button
                      key={s}
                      aria-pressed={s === size}
                      onClick={() => setSize(s)}
                      className={`min-h-12 px-5 border ${s === size
                        ? "border-[#0b2935] bg-[#e6eff0]"
                        : "border-[#0b2935]/20"
                        }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <label className="text-sm block mt-6 mb-3">
                Color — {color}
              </label>
              <div className="flex gap-3">
                {["Natural", "Sea mist", "Ivory"].map((c, i) => (
                  <button
                    key={c}
                    aria-label={c}
                    aria-pressed={c === color}
                    onClick={() => setColor(c)}
                    className={`w-11 h-11 rounded-full border-2 ${c === color
                      ? "border-[#0b2935] ring-2 ring-offset-2 ring-[#f8f7f3]"
                      : "border-transparent"
                      }`}
                    style={{
                      background: [selected.color, "#9aada3", "#e9e4d5"][i],
                    }}
                  />
                ))}
              </div>
              <p className="text-xs text-[#285f4d] my-6">
                ● In stock · Hand-finished and ready for the water
              </p>
              <div className="flex gap-3">
                <div className="flex border border-[#0b2935]/30">
                  <button
                    className="w-11 min-h-12"
                    aria-label="Decrease quantity"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                  >
                    −
                  </button>
                  <span className="self-center px-3 text-sm">{qty}</span>
                  <button
                    className="w-11"
                    aria-label="Increase quantity"
                    onClick={() => setQty(qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className={`${button} flex-1`}
                  onClick={() => add(selected, qty, size, color)}
                >
                  Add to bag <Icon name="bag" />
                </button>
              </div>
              <button
                className="min-h-12 w-full border border-[#0b2935] mt-3 text-sm"
                onClick={() => {
                  add(selected, qty, size, color);
                  go("Checkout");
                }}
              >
                Buy now
              </button>
              <p className="text-xs text-[#53676b] mt-5 mb-7">
                Complimentary US shipping · International delivery available
              </p>
              {[
                [
                  "Specifications",
                  `${selected.type} · ${size} × 22” × 2¾” · 65L. Single concave entry and a balanced rail for effortless control.`,
                ],
                [
                  "Materials & craftsmanship",
                  "Hand-finished EPS core, responsibly sourced wood stringer and bio-based epoxy resin. Designed for many seasons of saltwater.",
                ],
                [
                  "Shipping & returns",
                  "US delivery: 5–8 business days, complimentary. International: 8–14 business days, from $65. Unused boards may be returned within 30 days; return freight applies.",
                ],
              ].map(([h, t]) => (
                <details
                  key={h}
                  className="border-t border-[#0b2935]/20 py-4 text-sm"
                >
                  <summary className="cursor-pointer min-h-7">{h}</summary>
                  <p className="text-[#53676b] leading-7 pt-3">{t}</p>
                </details>
              ))}
            </div>
          </div>

          <section className="py-20">
            <h2 className="font-serif text-4xl mb-8">
              More ways to find your flow.
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {products
                .filter((p) => p.id !== selected.id)
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
            </div>
          </section>
        </main>
      )}

      {page === "Cart" && (
        <main className="max-w-6xl mx-auto px-5 py-16">
          <p className="text-xs tracking-[.2em] mb-3">YOUR NEXT ADVENTURE</p>
          <h1 className="font-serif text-5xl mb-10">
            Your bag <span className="text-2xl">({count})</span>
          </h1>
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-14">
            <CartLines />
            <div className="bg-[#eaece5] p-7 self-start">
              <h2 className="font-serif text-3xl mb-7">Order summary</h2>
              <div className="flex justify-between text-sm mb-4">
                <span>Subtotal</span>
                <span>{money(total)}</span>
              </div>
              <div className="flex justify-between text-sm mb-6">
                <span>Estimated US shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between py-5 border-t border-[#0b2935]/20">
                <span>Total · USD</span>
                <span>{money(total)}</span>
              </div>
              <button
                disabled={!count}
                onClick={() => go("Checkout")}
                className={`${button} w-full disabled:opacity-50`}
              >
                Proceed to checkout <Icon name="arrow" />
              </button>
              <button
                onClick={() => go("Shop")}
                className="text-sm min-h-12 w-full mt-3"
              >
                Continue shopping
              </button>
            </div>
          </div>
        </main>
      )}

      {page === "Checkout" && (
        <main className="max-w-6xl mx-auto px-5 py-14">
          {ordered ? (
            <div className="text-center py-20">
              <Icon name="check" className="mx-auto !w-14 !h-14" />
              <h1 className="font-serif text-5xl my-6">
                Your next chapter awaits.
              </h1>
              <p className="text-sm max-w-md mx-auto leading-7">
                Your demo order has been saved in this browser. No payment was
                taken and no order was sent. Thank you for exploring ALIE.
              </p>
              <button
                className={`${button} mt-8`}
                onClick={() => {
                  setOrdered(false);
                  go("Shop");
                }}
              >
                Back to the ocean
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs tracking-[.2em] mb-3">BAG / CHECKOUT</p>
              <h1 className="font-serif text-5xl mb-4">
                Almost in the water.
              </h1>
              <p className="text-sm text-[#53676b] mb-10">
                Prototype checkout — no payment is collected. Please use sample
                information.
              </p>
              <form
                className="grid md:grid-cols-[1.3fr_1fr] gap-12"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!count) {
                    setMessage("Add a board to your bag first.");
                    return;
                  }
                  try {
                    localStorage.setItem(
                      "alie-demo-order",
                      JSON.stringify({
                        total: total * (discount ? 0.9 : 1) + shippingCost,
                        at: new Date().toISOString(),
                      })
                    );
                  } catch {
                    /* storage unavailable */
                  }
                  setOrdered(true);
                  setCart([]);
                }}
              >
                <div className="space-y-7">
                  <h2 className="font-serif text-3xl">01 / Contact</h2>
                  <label className="block text-sm">
                    Email address
                    <input
                      required
                      type="email"
                      className={`${input} mt-2`}
                      placeholder="you@example.com"
                    />
                  </label>
                  <h2 className="font-serif text-3xl pt-3">
                    02 / Shipping address
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "First name",
                      "Last name",
                      "Address",
                      "City",
                      "State / region",
                      "Postal code",
                    ].map((n) => (
                      <label
                        className={`text-sm ${n === "Address" ? "col-span-2" : ""
                          }`}
                        key={n}
                      >
                        {n}
                        <input required className={`${input} mt-2`} />
                      </label>
                    ))}
                  </div>
                  <label className="block text-sm">
                    Country
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={`${input} mt-2`}
                    >
                      {[
                        "United States",
                        "United Kingdom",
                        "Australia",
                        "France",
                        "Portugal",
                        "Canada",
                        "Japan",
                        "Brazil",
                      ].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                  <h2 className="font-serif text-3xl">03 / Delivery</h2>
                  {["standard", "express"].map((s) => (
                    <label
                      key={s}
                      className="flex gap-3 items-center border border-[#0b2935]/20 p-4 min-h-14 text-sm"
                    >
                      <input
                        type="radio"
                        name="shipping"
                        checked={shipping === s}
                        onChange={() => setShipping(s)}
                        className="accent-[#104a55]"
                      />
                      <span className="flex-1 capitalize">
                        {s} ·{" "}
                        {s === "standard"
                          ? "5–14 business days"
                          : "3–5 business days"}
                      </span>
                      <span>
                        {s === "express"
                          ? "$95"
                          : country === "United States"
                            ? "Free"
                            : "$65"}
                      </span>
                    </label>
                  ))}
                  <h2 className="font-serif text-3xl">04 / Payment</h2>
                  <div className="border border-[#0b2935]/20 p-5 text-sm leading-7">
                    <label className="flex gap-3 items-center">
                      <input type="radio" checked readOnly /> Demo payment
                    </label>
                    <p className="text-[#53676b] mt-2">
                      This is a visual checkout prototype. No card details or
                      real payment required.
                    </p>
                  </div>
                </div>

                <div className="bg-[#eeeee7] p-6 self-start md:sticky md:top-6">
                  <h2 className="font-serif text-3xl">Your order</h2>
                  <CartLines />
                  <div className="flex gap-2 py-4">
                    <input
                      aria-label="Discount code"
                      id="discount"
                      className={input}
                      placeholder="Discount code"
                    />
                    <button
                      type="button"
                      className="min-h-12 px-4 border border-[#0b2935] text-sm"
                      onClick={() => {
                        const value = (
                          document.getElementById(
                            "discount"
                          ) as HTMLInputElement
                        ).value;
                        if (value.toUpperCase() === "ALIE10") {
                          setDiscount(true);
                          setMessage("10% demo discount applied.");
                        } else {
                          setMessage("Try ALIE10 for a 10% prototype discount.");
                        }
                      }}
                    >
                      Apply
                    </button>
                  </div>
                  <div className="text-sm space-y-4 py-5">
                    <p className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{money(total)}</span>
                    </p>
                    {discount && (
                      <p className="flex justify-between">
                        <span>ALIE10 · 10% off</span>
                        <span>−{money(total * 0.1)}</span>
                      </p>
                    )}
                    <p className="flex justify-between">
                      <span>Shipping</span>
                      <span>
                        {shippingCost ? money(shippingCost) : "Complimentary"}
                      </span>
                    </p>
                    <p className="text-xs text-[#53676b]">
                      Import duties and local taxes may apply at delivery.
                    </p>
                    <p className="flex justify-between text-lg border-t border-[#0b2935]/20 pt-5">
                      <span>Total · USD</span>
                      <span>
                        {money(total * (discount ? 0.9 : 1) + shippingCost)}
                      </span>
                    </p>
                  </div>
                  <button
                    disabled={!count}
                    className={`${button} w-full disabled:opacity-50`}
                  >
                    Place demo order <Icon name="arrow" />
                  </button>
                </div>
              </form>
            </>
          )}
        </main>
      )}

      {/* {(page === "About" || page === "Journal") && (
        <main>
          <section className="relative h-[490px] text-white flex items-center justify-center text-center px-6">
            <Photo className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#0b2935]/50" />
            <div className="relative">
              <p className="text-xs tracking-[.2em] mb-5">
                {page === "About"
                  ? "OUR STORY. OUR ELEMENT."
                  : "THE ALIE JOURNAL"}
              </p>
              <h1 className="font-serif text-6xl md:text-8xl">
                {page === "About"
                  ? "Born from the water."
                  : "Notes from the coast."}
              </h1>
            </div>
          </section>
          <section className="max-w-4xl mx-auto px-6 py-20">
            <p className="text-xs tracking-[.2em] mb-5">
              {page === "About" ? "THE ALIE PHILOSOPHY" : "FIELD NOTES / 001"}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              {page === "About"
                ? "The best things in life can’t be kept on shore."
                : "The beautiful art of slowing down."}
            </h2>
            <p className="text-[#53676b] leading-8 my-8">
              {page === "About"
                ? "ALIE began with a simple belief: a surfboard should be more than something you ride. It should be an extension of you. Shaped by years in the water, our boards bring together thoughtful design, honest craftsmanship, and an enduring love for the ocean."
                : "Before the world wakes, there is a different kind of quiet. Just you, the horizon, and the anticipation of the next set. We head to the Atlantic coast to rediscover the joy of taking the long way, riding a little slower, and leaving room for the unexpected."}
            </p>
            <div className="grid md:grid-cols-2 gap-10 my-12">
              <div>
                <h3 className="font-serif text-3xl mb-4">
                  Made with intention.
                </h3>
                <p className="text-sm leading-7 text-[#53676b]">
                  From the first sketch to the final polish, every detail has a
                  purpose. We work with experienced craftspeople and considered
                  materials to build boards made for years of exploration.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-3xl mb-4">
                  Always ocean-minded.
                </h3>
                <p className="text-sm leading-7 text-[#53676b]">
                  The ocean is our playground and our responsibility. We believe
                  in buying fewer, better things, looking after our coastlines,
                  and welcoming everyone into the lineup.
                </p>
              </div>
            </div>
            <button className={button} onClick={() => go("Shop")}>
              Find your board <Icon name="arrow" />
            </button>
          </section>
        </main>
      )} */}

      {page === "Contact" && (
        <main className="max-w-6xl mx-auto px-6 py-16">
          <p className="text-xs tracking-[.2em] mb-5">WE’RE HERE TO HELP</p>
          <h1 className="font-serif text-6xl mb-12">Let’s talk tides.</h1>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <Photo className="w-full h-72 object-cover mb-8" />
              <h2 className="font-serif text-3xl mb-4">
                Good conversations start here.
              </h2>
              <p className="text-sm leading-7 text-[#53676b]">
                Need help choosing a board, tracking a delivery, or planning
                your next adventure? Drop us a line.
              </p>
              <a
                href="mailto:hello@aliesurfboards.com"
                className="inline-block min-h-11 mt-5 underline"
              >
                hello@aliesurfboards.com
              </a>
              <p className="text-sm text-[#53676b]">
                Monday – Friday · 9am–5pm Pacific
              </p>
            </div>
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                try {
                  localStorage.setItem(
                    "alie-contact",
                    JSON.stringify(
                      Object.fromEntries(new FormData(e.currentTarget))
                    )
                  );
                } catch {
                  /* storage unavailable */
                }
                setMessage(
                  "Your message was saved locally for this prototype. It has not been sent."
                );
                e.currentTarget.reset();
              }}
            >
              {["Name", "Email", "Subject"].map((n) => (
                <label className="block text-sm" key={n}>
                  {n}
                  <input
                    required
                    name={n}
                    type={n === "Email" ? "email" : "text"}
                    className={`${input} mt-2`}
                  />
                </label>
              ))}
              <label className="block text-sm">
                Message
                <textarea
                  required
                  name="message"
                  className={`${input} mt-2 py-3 h-40`}
                />
              </label>
              <p className="text-xs text-[#53676b]">
                Demo form: messages are saved only in this browser.
              </p>
              <button className={button}>
                Send message <Icon name="arrow" />
              </button>
            </form>
          </div>
        </main>
      )}

      {page === "Account" && (
        <main className="max-w-2xl mx-auto text-center px-6 py-24">
          <Icon name="user" className="mx-auto !w-10 !h-10 mb-6" />
          <h1 className="font-serif text-5xl">Your ALIE, your way.</h1>
          <p className="text-sm text-[#53676b] leading-7 mt-6">
            You’re exploring a storefront prototype. Account sign-in isn’t
            connected; your bag is saved in this browser. You have{" "}
            {wishlist.length} board{wishlist.length === 1 ? "" : "s"} on your
            wishlist for this session.
          </p>
          <button onClick={() => go("Shop")} className={`${button} mt-8`}>
            Explore the collection
          </button>
        </main>
      )}

      {page !== "Checkout" && (

        // Inside your component:
        <section className="relative min-h-[75vh] md:min-h-[78vh] overflow-hidden isolate flex items-center justify-center px-5 py-24 text-deep-navy bg-ivory">

          {/* Background */}
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center scale-105"
            style={{
              backgroundImage: "url('/images/ocean-cta.jpg')",
            }}
          />

          {/* Sun-bleached Ivory & Sand Scrim */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ivory/85 via-ivory/75 to-sand/85" />

          <div className="w-full max-w-4xl mx-auto text-center">

            <p className="text-[10px] tracking-[0.4em] text-muted-sand font-medium mb-9 uppercase">
              ALIE SURFBOARDS · EST. FOR THE OPEN WATER
            </p>

            <h2 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tight text-deep-navy">
              Stay Close{" "}
              <span className="italic font-normal text-teal">
                <Highlighter
                  action="underline"
                  color="#104a55" // --color-warm-sand (use "#A68868" for higher contrast)
                  strokeWidth={2.5}
                  animationDuration={800}
                  iterations={2}
                  padding={6}
                  isView={true}
                >
                  To Ocean.
                </Highlighter>
              </span>
            </h2>

            <p className="max-w-md mx-auto text-sm md:text-base leading-7 mt-8 mb-12 text-slate-blue">
              Stories from the sea, new arrivals, and inspiration
              for wherever the waves take you.
            </p>

            {/* Light Frosted Ivory & Sand Form */}
            <form
              onSubmit={subscribe}
              className="max-w-[540px] mx-auto flex flex-col sm:flex-row
      items-center gap-2 p-2
      bg-ivory/70 backdrop-blur-2xl
      border border-muted-sand/30
      rounded-full shadow-[0_20px_60px_rgba(7,23,57,0.08)]"
            >
              <input
                name="email"
                required
                type="email"
                aria-label="Newsletter email address"
                placeholder="Your email address"
                className="w-full flex-1 min-w-0 h-14 px-6
        bg-transparent text-deep-navy text-sm
        placeholder:text-slate-blue/70 outline-none rounded-full"
              />

              <button
                type="submit"
                className="w-full sm:w-auto h-14 px-9 rounded-full
        bg-ocean text-ivory
        text-xs tracking-wider uppercase font-semibold
        hover:bg-teal transition-all duration-300
        flex items-center justify-center gap-3"
              >
                Stay connected
                <Icon name="arrow-right" />
              </button>
            </form>

            <p className="text-[10px] tracking-widest uppercase text-slate-blue mt-7">
              A little ocean in your inbox. Nothing more.
            </p>

          </div>
        </section>
      )}

      <footer className="bg-[#0b2935] text-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-[1312px] mx-auto">

          {/* Brand signature */}
          <div className="flex flex-col items-center text-center py-10 md:py-14">

            <button
              onClick={() => go("Home")}
              className="font-[family-name:var(--font-libre-baskerville)] text-6xl md:text-8xl tracking-[0.08em] font-normal"
            >
              ALIE
            </button>

            <p className="mt-5 text-[11px] md:text-xs tracking-[0.24em] uppercase text-[#e3c39d]">
              Shaped by the ocean. Built for your journey.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-7 mt-10">
              <a
                href="https://instagram.com/YOUR_HANDLE"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#cedbdc] hover:text-[#e3c39d] transition-colors duration-300"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://pinterest.com/YOUR_HANDLE"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="text-[#cedbdc] hover:text-[#e3c39d] transition-colors duration-300"
              >
                <FaPinterestP size={19} />
              </a>

              <a
                href="mailto:YOUR_EMAIL"
                aria-label="Email"
                className="text-[#cedbdc] hover:text-[#e3c39d] transition-colors duration-300"
              >
                <MdOutlineMail size={21} />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/15 pt-6 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.12em] text-[#aebfc3]">
            <p>
              © {year} ALIE SURFBOARDS. ALL RIGHTS RESERVED.
            </p>

            <p>
              MADE FOR THE WATER.
            </p>
          </div>

        </div>
      </footer>


      {drawer && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-[#061a21]/55"
            onClick={() => setDrawer(false)}
          />
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-heading"
            className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-[#f8f7f3] p-6 md:p-8 flex flex-col shadow-2xl motion-safe:animate-[slide-in_.25s_ease-out]"
          >
            <div className="flex justify-between items-center border-b border-[#0b2935]/20 pb-5">
              <h2 id="cart-heading" className="font-serif text-3xl">
                Your bag <span className="text-xl">({count})</span>
              </h2>
              <button
                aria-label="Close shopping bag"
                onClick={() => setDrawer(false)}
                className="w-11 h-11 flex items-center justify-center"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1">
              <CartLines />
            </div>
            <div className="border-t border-[#0b2935]/20 pt-6">
              <div className="flex justify-between mb-3">
                <span>Subtotal</span>
                <span>{money(total)}</span>
              </div>
              <p className="text-xs text-[#53676b] mb-6">
                Complimentary US shipping. International rates at checkout.
              </p>
              <button
                disabled={!count}
                onClick={() => go("Checkout")}
                className={`${button} w-full disabled:opacity-50`}
              >
                Checkout <Icon name="arrow" />
              </button>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <button
                  onClick={() => go("Cart")}
                  className="min-h-12 border border-[#0b2935]/30 text-sm"
                >
                  View bag
                </button>
                <button
                  onClick={() => {
                    setDrawer(false);
                    if (!count) go("Shop");
                  }}
                  className="text-sm min-h-12 underline"
                >
                  Continue shopping
                </button>
              </div>
              <p className="text-xs text-center text-[#53676b] mt-5">
                A new perspective is just a wave away.
              </p>
            </div>
          </div>
        </div>
      )}

      {message && (
        <div
          role="status"
          className="fixed bottom-5 left-5 right-5 md:left-auto md:max-w-md z-[60] bg-[#0b2935] border border-white/30 text-white shadow-xl px-6 py-5 text-sm leading-6 flex gap-5 items-center"
        >
          {message}
          <button
            aria-label="Dismiss notification"
            className="min-w-11 min-h-11"
            onClick={() => setMessage("")}
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  );
}

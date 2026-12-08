    export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

export const button =
  "min-h-12 px-7 inline-flex items-center justify-center gap-4 bg-[#0b2935] text-white text-sm transition-colors hover:bg-[#267c91] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#267c91]";
export const input =
  "w-full min-h-12 border border-[#0b2935]/25 bg-transparent px-4 text-sm outline-none focus:border-[#267c91] focus:ring-1 focus:ring-[#267c91]";

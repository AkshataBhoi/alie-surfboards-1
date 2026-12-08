export type Product = {
  id: number;
  name: string;
  type: string;
  price: number;
  color: string;
  length: string;
  tag: string;
};

export type Line = {
  id: number;
  size: string;
  color: string;
  qty: number;
};

export const products: Product[] = [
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

export const categories = [
  "All boards",
  "Shortboards",
  "Longboards",
  "Fish Surfboards",
  "Performance Boards",
];

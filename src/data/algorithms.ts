import type { Algorithm } from "../types/cube";

export const ALGORITHMS: Algorithm[] = [
  /* PLL */
  {
    id: "pll-aa",
    name: "Aa",
    category: "PLL",
    notation: "x R' U R' D2 R U' R' D2 R2 x'",
  },
  {
    id: "pll-aa-f",
    name: "Aa (front)",
    category: "PLL",
    notation: "R' D' R U' R' D R U' R' D' R U2 R' D R",
    isVariation: true,
  },
  {
    id: "pll-ab",
    name: "Ab",
    category: "PLL",
    notation: "x R2' D2 R U R' D2 R U' R x'",
  },
  {
    id: "pll-ab-l",
    name: "Ab (esquerda)",
    category: "PLL",
    notation: "R' D' R U2 R' D R U R' D' R U R' D R",
    isVariation: true,
  },
  {
    id: "pll-ua",
    name: "Ua",
    category: "PLL",
    notation: "M2' U M U2 M' U M2'",
  },
  {
    id: "pll-ua-r",
    name: "Ua (direita)",
    category: "PLL",
    notation: "R U R' U R' U' R2 U' R' U R' U R",
    isVariation: true,
  },
  {
    id: "pll-ub-l",
    name: "Ub (esquerda)",
    category: "PLL",
    notation: "R' U R' U' R3 U' R' U R U R2",
    isVariation: true,
  },

  {
    id: "pll-ub",
    name: "Ub",
    category: "PLL",
    notation: "R2' U R U R' U' R3 U' R' U R'",
  },
  {
    id: "pll-z",
    name: "Z",
    category: "PLL",
    notation: "M U' M2' U' M2' U' M U2 M2'",
  },
  {
    id: "pll-h",
    name: "H",
    category: "PLL",
    notation: "M2' U' M2' U2 M2' U' M2'",
  },
  {
    id: "pll-h-x",
    name: "H + U2",
    category: "PLL",
    notation: "M' U' M2' U2 M2' U' M2' U2 M'",
    isVariation: true,
  },
  {
    id: "pll-t",
    name: "T",
    category: "PLL",
    notation: "R U R' U' R' F R2 U' R' U' R U R' F'",
  },

  {
    id: "pll-f",
    name: "F",
    category: "PLL",
    notation: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
  },

  /* PLL */
];

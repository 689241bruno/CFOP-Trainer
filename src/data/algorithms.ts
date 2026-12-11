import type { Algorithm } from "../types/cube";

export const ALGORITHMS: Algorithm[] = [
  /* PLL */
  {
    id: "pll-aa",
    name: "Aa Perm",
    category: "PLL",
    notation: "x R' U R' D2 R U' R' D2 R2 x'",
  },
  {
    id: "pll-ab",
    name: "Ab Perm",
    category: "PLL",
    notation: "x R2' D2 R U R' D2 R U' R x'",
  },
  {
    id: "pll-ua",
    name: "Ua Perm (M)",
    category: "PLL",
    notation: "M2' U M U2 M' U M2'",
  },
  {
    id: "pll-ub-front",
    name: "Ub Perm (Parte montada na frente)",
    category: "PLL",
    notation: "R' U R' U' R3 U' R' U R U R2",
  },
  {
    id: "pll-ua-front",
    name: "Ua Perm (Parte montada na frente)",
    category: "PLL",
    notation: "R U R' U R' U' R2 U' R' U R' U R",
  },
  {
    id: "pll-ub",
    name: "Ub Perm (R)",
    category: "PLL",
    notation: "R2' U R U R' U' R3 U' R' U R'",
  },
  {
    id: "pll-z",
    name: "Z Perm",
    category: "PLL",
    notation: "M2' U M2' U M' U2 M2' U2 M'",
  },
  {
    id: "pll-h",
    name: "H Perm",
    category: "PLL",
    notation: "M2' U M2' U2 M2' U M2'",
  },

  /* PLL */
];

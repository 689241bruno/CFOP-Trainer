export type Category = "F2L" | "PLL" | "OLL";

export type AlgStatus = "not_started" | "learning" | "learned";

export interface Algorithm {
  id: string;
  name: string;
  category: Category;
  notation: string;
  isVariation?: boolean;
}

export interface SolvedRecord {
  id: string;
  timeMs: number;
  date: string;
  mode: "full" | "drill";
  scramble?: string;
  algorithmId?: string;
}

export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'lanthanide'
  | 'actinide'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'diatomic-nonmetal'
  | 'noble-gas'
  | 'unknown';

export type BondingExample = {
  text: string;
  diagram: string; // SVG string
};

export type ElementData = {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number | string;
  category: ElementCategory;
  period: number;
  group: number;
  electronShells: number[];
  history: string;
  bondingExamples: BondingExample;
  discoveredBy: string;
  meltingPoint?: number;
  boilingPoint?: number;
  usage: string;
  usageImage?: string;
};

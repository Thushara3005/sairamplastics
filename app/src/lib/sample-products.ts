import agroRound500 from "@/assets/agro-round-500.jpg";
export type Colour = { id?: string; name: string; hex: string };
export type Size = { id?: string; label: string; capacityMl: number; [key: string]: any };
export type Product = {
  slug: string;
  name: string;
  shape: string;
  material: string;
  shortDescription: string;
  description: string;
  applications: string[];
  moq: number;
  image: string;
  gallery: string[];
  sizes: Size[];
  colours: Colour[];
  featured?: boolean;
  category: "Round" | "Square" | "Narrow Neck" | "Wide Mouth" | "Handle" | string;
  variants?: any[];
  imagesData?: any[];
};

export const HERO_IMAGE = agroRound500;



export const APPLICATIONS = [
  {
    title: "Liquid Pesticides",
    description: "UN-certified leak-proof HDPE containers designed for toxic and highly active liquid pesticides.",
  },
  {
    title: "Herbicides & Weedicides",
    description: "Chemical-grade packaging built to withstand highly aggressive solvent-based agricultural formulas.",
  },
  {
    title: "Liquid Fertilizers",
    description: "Durable bottles and jerry cans for heavy, nutrient-dense soil conditioners and plant food.",
  },
  {
    title: "Bio-Stimulants",
    description: "UV-protected opaque bottles to maintain the efficacy and shelf-life of biological crop inputs.",
  },
  {
    title: "Fungicides",
    description: "Precision-dosing bottles engineered for safe storage and dispensing of fungal control chemicals.",
  },
  {
    title: "Adjuvants & Surfactants",
    description: "Reliable bulk packaging designed to prevent surfactant creep and ensure safe transportation.",
  },
] as const;

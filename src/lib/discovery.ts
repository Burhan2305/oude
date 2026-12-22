import { intensities, products, type NoteName, type Product } from "@/content/products";

export type Answers = { wearing: "women" | "men" | "any"; families: string[]; notes: NoteName[]; occasion: string; intensity: string };
export type Match = { product: Product; score: number; percent: number; reasons: string[] };

/** Transparent scoring: family 4, each loved note 2, occasion 3, intensity 3 (1 when one step away). */
export function recommend(a: Answers): Match[] {
  const best = (a.families.length ? 4 : 0) + a.notes.length * 2 + 6;
  return products
    .filter((p) => p.stock !== "Sold out" && (a.wearing === "any" || p.gender === a.wearing || p.gender === "unisex"))
    .map((product) => {
      const reasons: string[] = [];
      let score = 0;
      if (a.families.includes(product.family)) {
        score += 4;
        reasons.push(`${product.family} family`);
      }
      const shared = a.notes.filter((n) => product.key.includes(n));
      if (shared.length) {
        score += shared.length * 2;
        reasons.push(`features ${shared.join(" and ").toLowerCase()}`);
      }
      if ((product.occasions as readonly string[]).includes(a.occasion)) {
        score += 3;
        reasons.push(`made for ${a.occasion.toLowerCase()}`);
      }
      const gap = Math.abs(intensities.indexOf(product.intensity) - intensities.findIndex((i) => i === a.intensity));
      if (gap === 0) {
        score += 3;
        reasons.push(`${product.intensity.toLowerCase()} presence`);
      } else if (gap === 1) score += 1;
      return { product, score, percent: Math.round((score / best) * 100), reasons };
    })
    .sort((x, y) => y.score - x.score || Number(y.product.bestseller) - Number(x.product.bestseller))
    .slice(0, 3);
}

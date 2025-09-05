import type { BrandThemeConfig } from "../types";
import { BrandName } from "../types";
import { rustoleumHomeTheme } from "./rustoleumHome";
import { rustOleumTheme } from "./rustOleum";
import { wipeNewTheme } from "./wipeNew";
import { rustOTheme } from "./rustO";

export const brandThemes: Record<BrandName, BrandThemeConfig> = {
  [BrandName.RUSTOLEUM_HOME]: rustoleumHomeTheme,
  [BrandName.RUSTOLEUM]: rustOleumTheme,
  [BrandName.WIPENEW]: wipeNewTheme,
  [BrandName.RUST_O]: rustOTheme,
};

export function getBrandTheme(brandName: BrandName): BrandThemeConfig {
  const theme = brandThemes[brandName];
  if (!theme) {
    console.warn(`Theme for brand "${brandName}" not found. Falling back to Rustoleum Home theme.`);
    return brandThemes[BrandName.RUSTOLEUM_HOME];
  }
  return theme;
}

export function getAllBrandNames(): BrandName[] {
  return Object.values(BrandName);
}

export * from "./rustoleumHome";
export * from "./rustOleum";
export * from "./wipeNew";
export * from "./rustO";

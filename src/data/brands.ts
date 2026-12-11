import { BRANDS_PART_1 } from './brands-part1';
import { BRANDS_PART_2 } from './brands-part2';
import type { AirportBrand } from './brands-types';

export type {
  AirportBrand,
  AirportPlan,
  BrandFaq,
  BrandUpdateLog,
  ConflictRecord,
  FieldProvenance,
  FieldVerificationStatus,
} from './brands-types';

export const BRANDS: AirportBrand[] = [...BRANDS_PART_1, ...BRANDS_PART_2];

// Strictly ONE primary featured brand site-wide: 01 边缘节点 EdgeNova
export const PRIMARY_BRAND: AirportBrand = BRANDS[0];
export const OTHER_BRANDS: AirportBrand[] = BRANDS.slice(1);

export const TOTAL_BRANDS = BRANDS.length;
export const TOTAL_PLANS = BRANDS.reduce((sum, b) => sum + b.planCount, 0);
export const ONETIME_BRAND_COUNT = BRANDS.filter((b) => b.hasOneTime).length;
export const DEDICATED_LINE_COUNT = BRANDS.filter(
  (b) => b.lineTypes.includes('IPLC') || b.lineTypes.includes('IEPL')
).length;

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return BRANDS.find((b) => b.id === slug);
}

export function getBrandsByCategory(cat: string): AirportBrand[] {
  const matched = BRANDS.filter((b) => b.categories.includes(cat));
  // Enforce global rule: PRIMARY_BRAND (边缘节点 EdgeNova) is ALWAYS #1 in every topic list
  return [PRIMARY_BRAND, ...matched.filter((b) => b.id !== PRIMARY_BRAND.id)];
}

export function formatPrice(num: number | null): string {
  if (num == null) return '官网待核实';
  return Number.isInteger(num) ? `¥${num}` : `¥${num.toFixed(2)}`;
}

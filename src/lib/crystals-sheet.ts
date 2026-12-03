import { CrystalProduct } from "@/types/crystal-ecommerce";

export function getCrystalsSheetApiUrl(): string {
  return (
    process.env.CRYSTALS_SHEET_API_URL ||
    process.env.NEXT_PUBLIC_CRYSTALS_SHEET_API_URL ||
    ""
  ).trim();
}

export interface SheetCrystalRawItem {
  rowNumber: number;
  websiteStatus?: string;
  imageUrls?: string[];
  thumbnail?: string;
  fields: Record<string, string>;
}

export interface SheetCrystalResponse {
  success: boolean;
  total: number;
  updatedAt?: string;
  headers?: string[];
  items: SheetCrystalRawItem[];
}

export interface DynamicCrystalProduct extends CrystalProduct {
  crystalType: string;
  availability: string;
  rowNumber: number;
}

const FALLBACK_CRYSTAL_IMAGE = "/images/services/crystal_bracelets.png";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getField(fields: Record<string, string>, candidates: string[]): string {
  for (const key of candidates) {
    if (fields[key] !== undefined && String(fields[key]).trim() !== "") {
      return String(fields[key]).trim();
    }
  }
  const lowerMap: Record<string, string> = {};
  Object.keys(fields).forEach((k) => {
    lowerMap[k.toLowerCase().trim()] = fields[k];
  });
  for (const key of candidates) {
    const val = lowerMap[key.toLowerCase().trim()];
    if (val !== undefined && String(val).trim() !== "") {
      return String(val).trim();
    }
  }
  return "";
}

function parseListField(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function mapSheetItemToCrystal(
  item: SheetCrystalRawItem,
  usedSlugs: Set<string>
): DynamicCrystalProduct | null {
  const fields = item.fields || {};

  const name = getField(fields, ["Product Name", "Crystal Name", "Name", "Title"]);
  if (!name) return null;

  // Respect either "Website Status" or "Status" if set to Disabled/Inactive
  const websiteStatus = (item.websiteStatus || getField(fields, ["Website Status"]) || "Active").toLowerCase();
  const statusCol = getField(fields, ["Status"]).toLowerCase();
  const disabledValues = ["disabled", "inactive", "hidden", "no", "false"];
  if (disabledValues.includes(websiteStatus) || disabledValues.includes(statusCol)) {
    return null;
  }

  const categoryName =
    getField(fields, ["Product Category", "Category"]) || "Crystal Products";
  const crystalType =
    getField(fields, ["Crystal Type", "Stone Type", "Gemstone"]) || "Natural Crystal";
  const shortDesc =
    getField(fields, ["Short Description", "Summary", "Description"]) ||
    `${name} — authentic natural ${crystalType} crystal curated by Dr. Niyati Rana.`;
  const fullDesc =
    getField(fields, ["Full Description", "Description", "Details"]) || shortDesc;
  const availability =
    getField(fields, ["Product Availability", "Availability"]) || "Available";

  const rawIntentions = getField(fields, ["Healing Intention", "Healing Intentions", "Intention"]);
  const intentionsList = parseListField(rawIntentions);
  // If no explicit Healing Intention column exists, expose Crystal Type as the tag/filter value
  const effectiveIntentions = intentionsList.length > 0 ? intentionsList : [crystalType];

  const rawChakras = getField(fields, ["Chakra", "Chakra Focus", "Chakras"]);
  const chakrasList = parseListField(rawChakras);

  const rawBenefits = getField(fields, ["Healing Benefits", "Benefits"]);
  const benefitsList = parseListField(rawBenefits);

  const origin = getField(fields, ["Origin", "Mineral Origin"]) || "Ethically Sourced Natural Stone";
  const beadSize = getField(fields, ["Bead Size", "Size"]) || undefined;
  const weight = getField(fields, ["Weight"]) || undefined;
  const dimensions = getField(fields, ["Dimensions"]) || undefined;
  const cleansingMethod =
    getField(fields, ["Cleansing Method", "Care"]) ||
    "Rest under full moonlight or on a Selenite charging plate once a month to refresh its natural resonance.";
  const affirmation =
    getField(fields, ["Affirmation"]) ||
    `I welcome balanced energy, clarity, and calm into my daily life.`;

  let baseSlug = slugify(name) || `crystal-${item.rowNumber}`;
  if (usedSlugs.has(baseSlug)) {
    baseSlug = `${baseSlug}-${item.rowNumber}`;
  }
  usedSlugs.add(baseSlug);

  const images =
    item.imageUrls && item.imageUrls.length > 0
      ? item.imageUrls
      : [FALLBACK_CRYSTAL_IMAGE];

  return {
    id: `sheet-row-${item.rowNumber}`,
    rowNumber: item.rowNumber,
    name,
    slug: baseSlug,
    category: slugify(categoryName) as CrystalProduct["category"],
    categoryName,
    crystalType,
    availability,
    price: 0,
    rating: 5,
    reviewCount: 0,
    inStock: availability.toLowerCase() !== "unavailable" && availability.toLowerCase() !== "out of stock",
    stockCount: 1,
    isFeatured: true,
    images,
    thumbnail: images[0] || FALLBACK_CRYSTAL_IMAGE,
    shortDesc,
    description: fullDesc,
    healingBenefits:
      benefitsList.length > 0
        ? benefitsList
        : [
            shortDesc,
            `Natural ${crystalType} specimen curated and energized by Dr. Niyati Rana`,
            "Suitable for daily wear, meditation, or personal space harmony",
          ],
    chakra: (chakrasList.length > 0 ? chakrasList : [crystalType]) as CrystalProduct["chakra"],
    intention: effectiveIntentions as CrystalProduct["intention"],
    zodiac: ["All Signs"],
    beadSize,
    weight,
    dimensions,
    origin,
    reikiAttuned: true,
    cleansingMethod,
    affirmation,
  };
}

export async function fetchSheetCrystals(): Promise<DynamicCrystalProduct[]> {
  const apiUrl = getCrystalsSheetApiUrl();
  if (!apiUrl) {
    throw new Error("CRYSTALS_SHEET_API_URL environment variable is not configured on the server.");
  }

  const response = await fetch(apiUrl, {
    method: "GET",
    redirect: "follow",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Google Sheet API returned ${response.status}`);
  }

  const data: SheetCrystalResponse = await response.json();
  if (!data || !Array.isArray(data.items)) {
    return [];
  }

  const usedSlugs = new Set<string>();
  const mapped: DynamicCrystalProduct[] = [];

  for (const rawItem of data.items) {
    const product = mapSheetItemToCrystal(rawItem, usedSlugs);
    if (product) {
      mapped.push(product);
    }
  }

  return mapped;
}

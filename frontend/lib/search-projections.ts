import type { Category, PlaceCategoryId } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route } from "@/types/route";
import type { SearchDocument, SearchEntityType } from "@/types/search";

interface SearchProjectionContext {
  categories?: Category[];
  provinces?: Province[];
}

function compactTextParts(parts: Array<string | number | undefined>) {
  return parts
    .map((part) => (typeof part === "number" ? String(part) : part))
    .filter((part): part is string => Boolean(part && part.trim().length > 0));
}

export function normalizeSearchText(...parts: Array<string | number | undefined>) {
  return compactTextParts(parts)
    .join(" ")
    .normalize("NFKC")
    .toLocaleLowerCase("th-TH")
    .replace(/\s+/g, " ")
    .trim();
}

function navigationPathFor(entityType: SearchEntityType, slug: string) {
  if (entityType === "route") {
    return "/routes/" + slug;
  }

  if (entityType === "place") {
    return "/places/" + slug;
  }

  return "/provinces/" + slug;
}

function getProvinceSlugs(provinceIds: string[], provinces: Province[] = []) {
  return provinceIds
    .map((provinceId) => provinces.find((province) => province.id === provinceId)?.slug)
    .filter((slug): slug is string => Boolean(slug));
}

function getProvinceLabels(provinceIds: string[], provinces: Province[] = []) {
  return provinceIds.flatMap((provinceId) => {
    const province = provinces.find((item) => item.id === provinceId);
    return province ? [province.nameTh, province.nameEn, province.region] : [];
  });
}

function getCategoryLabels(categoryId: PlaceCategoryId, categories: Category[] = []) {
  const category = categories.find((item) => item.id === categoryId);

  if (!category) {
    return [categoryId];
  }

  return [category.id, category.slug, category.labelTh, category.shortLabelTh, category.labelEn, category.description];
}

export function routeToSearchDocument(route: Route, context: SearchProjectionContext = {}): SearchDocument {
  const provinceLabels = getProvinceLabels(route.provinceIds, context.provinces);
  const provinceSlugs = getProvinceSlugs(route.provinceIds, context.provinces);
  const categoryIds: PlaceCategoryId[] = ["route"];

  return {
    id: route.id,
    entityType: "route",
    slug: route.slug,
    title: route.title,
    subtitle: route.subtitle,
    description: route.summary,
    image: route.coverImageUrl,
    navigationPath: navigationPathFor("route", route.slug),
    categoryIds,
    provinceSlugs,
    tags: route.tags,
    verificationStatus: route.verification.status,
    searchableText: normalizeSearchText(
      route.title,
      route.subtitle,
      route.summary,
      route.region,
      ...provinceLabels,
      ...route.tags,
      ...route.recommendedVehicleTypes,
      route.durationDays,
      route.durationNights,
      route.estimatedDistanceKm,
      "route",
      "road trip",
    ),
  };
}

export function placeToSearchDocument(place: Place, context: SearchProjectionContext = {}): SearchDocument {
  const provinceLabels = getProvinceLabels([place.provinceId], context.provinces);
  const provinceSlugs = getProvinceSlugs([place.provinceId], context.provinces);
  const categoryLabels = getCategoryLabels(place.category, context.categories);

  return {
    id: place.id,
    entityType: "place",
    slug: place.slug,
    title: place.nameTh,
    subtitle: place.nameEn,
    description: place.shortDescription ?? place.roadTripNotes,
    image: place.coverImageUrl,
    navigationPath: navigationPathFor("place", place.slug),
    categoryIds: [place.category],
    provinceSlugs,
    tags: place.tags,
    verificationStatus: place.verification.status,
    searchableText: normalizeSearchText(
      place.nameTh,
      place.nameEn,
      place.shortDescription,
      place.roadTripNotes,
      place.address,
      ...provinceLabels,
      ...categoryLabels,
      ...place.tags,
      "place",
    ),
  };
}

export function provinceToSearchDocument(province: Province): SearchDocument {
  return {
    id: province.id,
    entityType: "province",
    slug: province.slug,
    title: province.nameTh,
    subtitle: province.nameEn,
    description: province.description,
    image: province.coverImageUrl,
    navigationPath: navigationPathFor("province", province.slug),
    categoryIds: [],
    provinceSlugs: [province.slug],
    tags: [province.region],
    searchableText: normalizeSearchText(
      province.nameTh,
      province.nameEn,
      province.region,
      province.description,
      province.slug,
      "province",
    ),
  };
}

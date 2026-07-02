import { categories } from "@/data/categories";
import { places } from "@/data/places";
import { provinces } from "@/data/provinces";
import { routes } from "@/data/routes";

export function getRoutes() {
  return routes
    .filter((route) => route.isPublished)
    .sort((a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER));
}

export function getRouteBySlug(slug: string) {
  return getRoutes().find((route) => route.slug === slug);
}

export function getPlaces() {
  return places.filter((place) => place.isPublished);
}

export function getPlaceBySlug(slug: string) {
  return getPlaces().find((place) => place.slug === slug);
}

export function getPlaceById(id: string) {
  return getPlaces().find((place) => place.id === id);
}

export function getProvinces() {
  return provinces.filter((province) => province.isActive);
}

export function getProvinceBySlug(slug: string) {
  return getProvinces().find((province) => province.slug === slug);
}

export function getCategories() {
  return categories;
}

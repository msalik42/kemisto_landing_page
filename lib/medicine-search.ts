export type SearchLocation = { latitude: number; longitude: number };
export type MedicineStore = {
  slug: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  stockUpdatedAt: string | null;
  distanceKm: number | null;
  location: SearchLocation | null;
  websiteUrl: string;
  sample: boolean;
  medicines: {
    name: string;
    pack: string;
    price: string | null;
    inStock: boolean;
  }[];
};
export type MedicineSearchResult = {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  mode: "nearby" | "city" | "all";
  radiusKm: number | null;
  stores: MedicineStore[];
};
export const radii = [5, 10, 25, 50] as const;
export function cleanSearch(value: string | null) {
  return (value || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}
export function searchHref(q: string, city = "", page = 1, radius = 10) {
  const params = new URLSearchParams({ q: cleanSearch(q) });
  if (city.trim()) params.set("city", cleanSearch(city));
  if (page > 1) params.set("page", String(page));
  if (radius !== 10 && radii.includes(radius as (typeof radii)[number]))
    params.set("radius", String(radius));
  return "/search?" + params;
}
export function searchPage(value: string | null) {
  return value && /^\d+$/.test(value)
    ? Math.min(1000, Math.max(1, Number(value)))
    : 1;
}
export function pageNumbers(page: number, total: number) {
  const start = Math.max(1, Math.min(page - 2, total - 4));
  return Array.from(
    { length: Math.min(5, total) },
    (_, index) => start + index,
  );
}
export function storeDirections(
  store: Pick<MedicineStore, "name" | "address" | "city" | "location">,
) {
  if (store.location)
    return (
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        store.location.latitude + "," + store.location.longitude,
      )
    );
  return (
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      [store.name, store.address, store.city].filter(Boolean).join(", "),
    )
  );
}

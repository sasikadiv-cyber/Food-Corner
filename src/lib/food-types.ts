import type { MealCategory, MenuItem } from "./menu-data";

export type FilterState =
  | { kind: "all" }
  | { kind: "category"; value: MealCategory }
  | { kind: "tag"; value: string };

export type FoodTypeIcon = "cup" | "bowl" | "moon" | "leaf" | "grain" | "donut";

export const foodTypes: { id: string; label: string; icon: FoodTypeIcon; filter: FilterState }[] = [
  { id: "breakfast", label: "Breakfast", icon: "cup", filter: { kind: "category", value: "breakfast" } },
  { id: "lunch", label: "Lunch", icon: "bowl", filter: { kind: "category", value: "lunch" } },
  { id: "dinner", label: "Dinner", icon: "moon", filter: { kind: "category", value: "dinner" } },
  { id: "vegetarian", label: "Vegetarian", icon: "leaf", filter: { kind: "tag", value: "Vegetarian" } },
  { id: "gluten-free", label: "Gluten free", icon: "grain", filter: { kind: "tag", value: "Gluten free" } },
  { id: "sweet", label: "Sweet", icon: "donut", filter: { kind: "tag", value: "Sweet" } },
];

export function matchesFilter(item: MenuItem, filter: FilterState) {
  if (filter.kind === "all") return true;
  if (filter.kind === "category") return item.category === filter.value;
  return item.tags.includes(filter.value) || (filter.value === "Vegetarian" && item.tags.includes("Plant based"));
}

export function filterLabel(filter: FilterState) {
  if (filter.kind === "all") return "Everything on the stove";
  if (filter.kind === "category") {
    return { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" }[filter.value];
  }
  return filter.value;
}

import { FoodCornerExperience } from "@/components/food-corner-experience";
import { menuSeed, type MenuItem } from "@/lib/menu-data";

const items: MenuItem[] = menuSeed.map((item, index) => ({ ...item, id: index + 1 }));

export default function HomePage() {
  return <FoodCornerExperience items={items} />;
}

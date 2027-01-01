export type MealCategory = "breakfast" | "lunch" | "dinner";

export const DELIVERY_FEE = 400;

export type MenuItem = {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MealCategory;
  ingredients: string[];
  tags: string[];
  position: number;
  rating: number;
  prepMinutes: number;
  badge?: "Chef's pick" | "New" | "Limited" | "Popular";
};

export type MenuSeed = Omit<MenuItem, "id">;

export const mealCategories: { id: MealCategory; label: string; time: string }[] = [
  { id: "breakfast", label: "Breakfast", time: "7:00 — 11:30" },
  { id: "lunch", label: "Lunch", time: "11:30 — 16:00" },
  { id: "dinner", label: "Dinner", time: "17:00 — 22:30" },
];

export const menuSeed: MenuSeed[] = [
  {
    slug: "avocado-poached-egg",
    name: "Avocado & poached egg",
    description: "Smashed avocado on sourdough, a slow-poached egg and lemon-dressed baby spinach.",
    price: 2000,
    image: "/dishes/avocado-toast.jpg",
    category: "breakfast",
    ingredients: ["Sourdough", "Avocado", "Free-range egg", "Baby spinach", "Chilli"],
    tags: ["Vegetarian", "House favourite"],
    position: 1,
    rating: 4.7,
    prepMinutes: 15,
    badge: "Chef's pick",
  },
  {
    slug: "ricotta-pancakes",
    name: "Ricotta pancakes",
    description: "Cloud-light ricotta pancakes with cultured butter, warm berries and pure maple syrup.",
    price: 1800,
    image: "/dishes/ricotta-pancakes.jpg",
    category: "breakfast",
    ingredients: ["Ricotta", "Buttermilk", "Blueberry", "Raspberry", "Maple"],
    tags: ["Vegetarian", "Sweet"],
    position: 2,
    rating: 4.5,
    prepMinutes: 20,
    badge: "New",
  },
  {
    slug: "green-morning-bowl",
    name: "Green morning bowl",
    description: "Warm quinoa, kale and avocado with a jammy egg, fresh herbs and toasted seeds.",
    price: 1700,
    image: "/dishes/green-breakfast.jpg",
    category: "breakfast",
    ingredients: ["Quinoa", "Kale", "Avocado", "Free-range egg", "Pumpkin seed"],
    tags: ["Vegetarian", "Gluten free"],
    position: 3,
    rating: 4.6,
    prepMinutes: 18,
  },
  {
    slug: "citrus-roast-salmon",
    name: "Citrus roast salmon",
    description: "Roast salmon with asparagus, sweet citrus, pea shoots and a delicate dill dressing.",
    price: 2800,
    image: "/dishes/citrus-salmon.jpg",
    category: "lunch",
    ingredients: ["Salmon", "Asparagus", "Orange", "Pea shoots", "Dill"],
    tags: ["Gluten free", "Rich in omega 3"],
    position: 1,
    rating: 4.8,
    prepMinutes: 25,
    badge: "Popular",
  },
  {
    slug: "pumpkin-ancient-grains",
    name: "Pumpkin & ancient grains",
    description: "Caramelised pumpkin, pearl barley and whipped feta with pomegranate and greens.",
    price: 2200,
    image: "/dishes/pumpkin-grains.jpg",
    category: "lunch",
    ingredients: ["Pumpkin", "Pearl barley", "Feta", "Pomegranate", "Kale"],
    tags: ["Vegetarian", "Seasonal"],
    position: 2,
    rating: 4.6,
    prepMinutes: 22,
  },
  {
    slug: "truffle-tagliatelle",
    name: "Truffle tagliatelle",
    description: "Fresh egg pasta folded through parmesan cream with roast mushroom and thyme.",
    price: 2600,
    image: "/dishes/truffle-tagliatelle.jpg",
    category: "lunch",
    ingredients: ["Tagliatelle", "Parmesan", "Mushroom", "Cream", "Thyme"],
    tags: ["Vegetarian", "Made fresh daily"],
    position: 3,
    rating: 4.7,
    prepMinutes: 20,
  },
  {
    slug: "duck-carrot-jus",
    name: "Duck, carrot & jus",
    description: "Rosy duck breast with silky carrot puree, glazed heirloom carrots and thyme jus.",
    price: 3400,
    image: "/dishes/duck-carrot.jpg",
    category: "dinner",
    ingredients: ["Duck breast", "Heirloom carrot", "Thyme", "Red wine jus"],
    tags: ["Gluten free", "Chef's selection"],
    position: 1,
    rating: 4.9,
    prepMinutes: 30,
    badge: "Limited",
  },
  {
    slug: "wild-mushroom-risotto",
    name: "Wild mushroom risotto",
    description: "Carnaroli rice, roast wild mushrooms and aged parmesan finished with chive oil.",
    price: 2700,
    image: "/dishes/mushroom-risotto.jpg",
    category: "dinner",
    ingredients: ["Carnaroli rice", "Wild mushroom", "Parmesan", "Chive"],
    tags: ["Vegetarian", "Gluten free"],
    position: 2,
    rating: 4.8,
    prepMinutes: 28,
  },
  {
    slug: "charred-cauliflower",
    name: "Charred cauliflower",
    description: "Golden cauliflower with almond, golden raisin, soft puree and bright herb oil.",
    price: 2400,
    image: "/dishes/charred-cauliflower.jpg",
    category: "dinner",
    ingredients: ["Cauliflower", "Almond", "Golden raisin", "Parsley"],
    tags: ["Plant based", "Gluten free"],
    position: 3,
    rating: 4.7,
    prepMinutes: 24,
  },
];

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

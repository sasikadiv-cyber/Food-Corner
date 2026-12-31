export type MealCategory = "breakfast" | "lunch" | "dinner";

export const DELIVERY_FEE = 400;

export type MenuItem = {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  price: number;
  image: string;
  category: MealCategory;
  ingredients: string[];
  tags: string[];
  position: number;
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
    shortName: "Avocado\npoached egg",
    description: "Smashed avocado on sourdough, a slow-poached egg and lemon-dressed baby spinach.",
    price: 2000,
    image: "https://images.pexels.com/photos/7936964/pexels-photo-7936964.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "breakfast",
    ingredients: ["Sourdough", "Avocado", "Free-range egg", "Baby spinach", "Chilli"],
    tags: ["Vegetarian", "House favourite"],
    position: 1,
  },
  {
    slug: "ricotta-pancakes",
    name: "Ricotta pancakes",
    shortName: "Ricotta\nwarm berries",
    description: "Cloud-light ricotta pancakes with cultured butter, warm berries and pure maple syrup.",
    price: 1800,
    image: "https://images.pexels.com/photos/10686447/pexels-photo-10686447.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "breakfast",
    ingredients: ["Ricotta", "Buttermilk", "Blueberry", "Raspberry", "Maple"],
    tags: ["Vegetarian", "Sweet"],
    position: 2,
  },
  {
    slug: "green-morning-bowl",
    name: "Green morning bowl",
    shortName: "Green morning\ngrain bowl",
    description: "Warm quinoa, kale and avocado with a jammy egg, fresh herbs and toasted seeds.",
    price: 1700,
    image: "https://images.pexels.com/photos/18535641/pexels-photo-18535641.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "breakfast",
    ingredients: ["Quinoa", "Kale", "Avocado", "Free-range egg", "Pumpkin seed"],
    tags: ["Vegetarian", "Gluten free"],
    position: 3,
  },
  {
    slug: "citrus-roast-salmon",
    name: "Citrus roast salmon",
    shortName: "Citrus roast\nsalmon",
    description: "Roast salmon with asparagus, sweet citrus, pea shoots and a delicate dill dressing.",
    price: 2800,
    image: "https://images.pexels.com/photos/5152283/pexels-photo-5152283.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "lunch",
    ingredients: ["Salmon", "Asparagus", "Orange", "Pea shoots", "Dill"],
    tags: ["Gluten free", "Rich in omega 3"],
    position: 1,
  },
  {
    slug: "pumpkin-ancient-grains",
    name: "Pumpkin & ancient grains",
    shortName: "Roast pumpkin\nancient grains",
    description: "Caramelised pumpkin, pearl barley and whipped feta with pomegranate and greens.",
    price: 2200,
    image: "https://images.pexels.com/photos/4899793/pexels-photo-4899793.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "lunch",
    ingredients: ["Pumpkin", "Pearl barley", "Feta", "Pomegranate", "Kale"],
    tags: ["Vegetarian", "Seasonal"],
    position: 2,
  },
  {
    slug: "truffle-tagliatelle",
    name: "Truffle tagliatelle",
    shortName: "Truffle\ntagliatelle",
    description: "Fresh egg pasta folded through parmesan cream with roast mushroom and thyme.",
    price: 2600,
    image: "https://images.pexels.com/photos/32623054/pexels-photo-32623054.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "lunch",
    ingredients: ["Tagliatelle", "Parmesan", "Mushroom", "Cream", "Thyme"],
    tags: ["Vegetarian", "Made fresh daily"],
    position: 3,
  },
  {
    slug: "duck-carrot-jus",
    name: "Duck, carrot & jus",
    shortName: "Seared duck\ncarrot & jus",
    description: "Rosy duck breast with silky carrot puree, glazed heirloom carrots and thyme jus.",
    price: 3400,
    image: "https://images.pexels.com/photos/38431257/pexels-photo-38431257.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "dinner",
    ingredients: ["Duck breast", "Heirloom carrot", "Thyme", "Red wine jus"],
    tags: ["Gluten free", "Chef's selection"],
    position: 1,
  },
  {
    slug: "wild-mushroom-risotto",
    name: "Wild mushroom risotto",
    shortName: "Wild mushroom\nrisotto",
    description: "Carnaroli rice, roast wild mushrooms and aged parmesan finished with chive oil.",
    price: 2700,
    image: "https://images.pexels.com/photos/11190138/pexels-photo-11190138.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "dinner",
    ingredients: ["Carnaroli rice", "Wild mushroom", "Parmesan", "Chive"],
    tags: ["Vegetarian", "Gluten free"],
    position: 2,
  },
  {
    slug: "charred-cauliflower",
    name: "Charred cauliflower",
    shortName: "Charred\ncauliflower",
    description: "Golden cauliflower with almond, golden raisin, soft puree and bright herb oil.",
    price: 2400,
    image: "https://images.pexels.com/photos/32560856/pexels-photo-32560856.jpeg?auto=compress&cs=tinysrgb&w=1000",
    category: "dinner",
    ingredients: ["Cauliflower", "Almond", "Golden raisin", "Parsley"],
    tags: ["Plant based", "Gluten free"],
    position: 3,
  },
];

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
